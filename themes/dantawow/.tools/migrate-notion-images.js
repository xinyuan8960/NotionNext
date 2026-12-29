#!/usr/bin/env node
/**
 * 把文章里的 Notion 图片转成 WebP 传到 R2，并写入 notion-images.json。
 * 只处理对照表里没有的图片，可重复运行。用法见 docs/developer/DANTAWOW_RUNBOOK.md
 *
 * 放在 .tools/ 是因为 themes/ 下的普通文件都会被 webpack 打进网页包，点开头的目录除外。
 *
 *   node themes/dantawow/.tools/migrate-notion-images.js [关键词或路径] [--dry-run] [--site=网址]
 */
const { execFileSync } = require('node:child_process')
const crypto = require('node:crypto')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const sharp = require('sharp')
const {
  createR2Client,
  readR2Config
} = require('../../../scripts/process-dantawow-images')
const { getNotionFileId } = require('../notionFileId')

const MANIFEST = path.join(__dirname, '../notion-images.json')
const DEFAULT_SITE = 'https://www.dantawow.com'
const EXTRA_PATHS = ['/about'] // 不在文章列表里、但主题固定链接到的页面
const MAX_DIMENSION = 2000
const QUALITY = 80
const CONCURRENCY = 4
const RETRY_DELAY = 5000
const TIMEOUT = 60000

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

const parseArgs = argv => {
  const options = { site: DEFAULT_SITE, dryRun: false, filter: '' }
  for (const argument of argv) {
    if (argument === '--dry-run') options.dryRun = true
    else if (argument.startsWith('--site=')) {
      options.site = new URL(argument.slice(7)).origin
    } else if (argument.startsWith('--')) {
      throw new Error(`未知参数：${argument}`)
    } else options.filter = argument
  }
  return options
}

// 旁路密钥只发给本项目的 Vercel 预览域名
const getSiteHeaders = site => {
  const secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET
  return secret &&
    /^https:\/\/[a-z0-9-]+-dantawows-projects\.vercel\.app$/.test(site)
    ? { 'x-vercel-protection-bypass': secret }
    : {}
}

const fetchPageProps = async (site, pathname) => {
  const response = await fetch(site + encodeURI(decodeURI(pathname)), {
    headers: getSiteHeaders(site),
    signal: AbortSignal.timeout(TIMEOUT)
  })
  if (!response.ok) throw new Error(`HTTP ${response.status} ${pathname}`)
  const html = await response.text()
  const json = html.match(
    /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/
  )?.[1]
  if (!json) throw new Error(`页面里没有数据：${pathname}`)
  return JSON.parse(json).props.pageProps
}

const listPages = async site => {
  const props = await fetchPageProps(site, '/')
  const pages = new Map()
  for (const page of [
    ...(props.allNavPages || []),
    ...(props.allLinkPages || [])
  ]) {
    const pathname = page.href || `/${page.slug}`
    if (pathname.startsWith('/') && !pages.has(pathname)) {
      pages.set(pathname, page.title)
    }
  }
  EXTRA_PATHS.forEach(pathname => {
    if (!pages.has(pathname)) pages.set(pathname, pathname)
  })
  return [...pages].map(([pathname, title]) => ({ pathname, title }))
}

const toProxyUrl = (source, blockId) =>
  `https://www.notion.so/image/${encodeURIComponent(source)}?table=block&id=${blockId}`

const collectPageImages = post => {
  const images = new Map()
  const add = (source, url) => {
    const fileId = getNotionFileId(source)
    if (fileId && !images.has(fileId)) images.set(fileId, url)
  }

  add(post?.pageCover, post?.pageCover)
  const signedUrls = post?.blockMap?.signed_urls || {}
  for (const [id, entry] of Object.entries(post?.blockMap?.block || {})) {
    const value = entry?.value
    const source = value?.properties?.source?.[0]?.[0]
    if (value?.type !== 'image' || !source) continue
    add(source, signedUrls[id] || toProxyUrl(source, value.id))
  }
  return images
}

// 相册等子页面不在文章列表里，而文章数据只带每个子页面开头的几张图，需要逐页再读
const collectChildPages = post => {
  const blocks = post?.blockMap?.block || {}
  const collections = post?.blockMap?.collection || {}
  const isInsidePost = value => {
    const visited = new Set()
    let parentId = value.parent_id
    while (parentId && !visited.has(parentId)) {
      if (parentId === post.id) return true
      visited.add(parentId)
      parentId = (blocks[parentId] || collections[parentId])?.value?.parent_id
    }
    return false
  }
  return Object.values(blocks)
    .map(entry => entry?.value)
    .filter(value => value?.type === 'page' && isInsidePost(value))
    .map(value => ({
      pathname: `/${value.id}`,
      title: value.properties?.title?.map(([text]) => text).join('') || value.id
    }))
}

const download = async url => {
  const response = await fetch(url, {
    // Notion 的图片代理会拒绝 Node 默认的请求标识
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; image-migration)' },
    signal: AbortSignal.timeout(TIMEOUT)
  })
  if (!response.ok) throw new Error(`下载失败 HTTP ${response.status}`)
  return Buffer.from(await response.arrayBuffer())
}

const isHeic = input =>
  input.toString('latin1', 4, 8) === 'ftyp' &&
  /^(heic|heix|hevc|hevx|heim|heis|mif1|msf1)$/.test(
    input.toString('latin1', 8, 12)
  )

// sharp 的预编译版不含 HEIC 解码器，借用 macOS 自带的 sips
const decodeHeic = input => {
  if (process.platform !== 'darwin') {
    throw new Error('HEIC 图片需要在 macOS 上转换')
  }
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dantawow-heic-'))
  try {
    const source = path.join(directory, 'input.heic')
    const target = path.join(directory, 'output.png')
    fs.writeFileSync(source, input)
    execFileSync('sips', ['-s', 'format', 'png', source, '--out', target], {
      stdio: 'ignore'
    })
    return fs.readFileSync(target)
  } finally {
    fs.rmSync(directory, { recursive: true, force: true })
  }
}

// sharp 默认不保留元数据，拍摄位置、设备等信息会被去掉
const convert = input =>
  sharp(isHeic(input) ? decodeHeic(input) : input)
    .rotate()
    .resize({
      width: MAX_DIMENSION,
      height: MAX_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true
    })
    .webp({ quality: QUALITY, effort: 5 })
    .toBuffer({ resolveWithObject: true })

const readManifest = () => JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))

const writeManifest = manifest => {
  const sorted = Object.fromEntries(
    Object.entries(manifest).sort(([a], [b]) => (a < b ? -1 : 1))
  )
  const temporary = `${MANIFEST}.${process.pid}.tmp`
  fs.writeFileSync(temporary, `${JSON.stringify(sorted, null, 2)}\n`)
  fs.renameSync(temporary, MANIFEST)
}

const createUploader = () => {
  const r2 = readR2Config()
  const s3 = require('@aws-sdk/client-s3')
  const client = createR2Client(s3, r2)
  return async (fileId, output) => {
    const digest = crypto
      .createHash('sha256')
      .update(output)
      .digest('hex')
      .slice(0, 8)
    const key = `notion/${fileId}-${digest}.webp`
    await client.send(
      new s3.PutObjectCommand({
        Bucket: r2.bucket,
        Key: key,
        Body: output,
        ContentType: 'image/webp',
        CacheControl: 'public, max-age=31536000, immutable'
      })
    )
    const url = `${r2.publicBaseUrl}/${key}`
    const check = await fetch(url, {
      method: 'HEAD',
      signal: AbortSignal.timeout(TIMEOUT)
    })
    if (!check.ok) throw new Error(`上传后无法访问 HTTP ${check.status}`)
    return url
  }
}

const main = async () => {
  const { site, dryRun, filter } = parseArgs(process.argv.slice(2))
  const manifest = readManifest()
  const upload = dryRun ? null : createUploader()
  const pages = (await listPages(site)).filter(
    ({ pathname, title }) =>
      !filter || pathname === filter || title.includes(filter)
  )
  if (!pages.length) throw new Error(`没有匹配的页面：${filter}`)

  const failures = []
  let done = 0

  const processPage = async ({ pathname, title }) => {
    const { post } = await fetchPageProps(site, pathname)
    let images = collectPageImages(post)
    const pending = [...images.keys()].filter(fileId => !manifest[fileId])
    console.log(
      `\n${title}：共 ${images.size} 张 Notion 图片，待迁移 ${pending.length} 张`
    )

    // 页面缓存较久时签名已过期；刚才的访问会触发页面更新，稍等再取一次新地址
    let refresh = null
    const refreshImages = () =>
      (refresh ||= wait(RETRY_DELAY)
        .then(() => fetchPageProps(site, pathname))
        .then(props => {
          images = collectPageImages(props.post)
        }))

    const migrate = async fileId => {
      const input = await download(images.get(fileId)).catch(async () => {
        await refreshImages()
        return download(images.get(fileId))
      })
      const { data, info } = await convert(input)
      const summary = `${fileId} ${isHeic(input) ? 'HEIC ' : ''}${Math.round(input.length / 1024)}KB → ${info.width}x${info.height} ${Math.round(data.length / 1024)}KB`
      if (upload) manifest[fileId] = await upload(fileId, data)
      done += 1
      console.log(`  OK ${summary}`)
    }

    const queue = [...pending]
    await Promise.all(
      Array.from({ length: CONCURRENCY }, async () => {
        while (queue.length) {
          const fileId = queue.shift()
          try {
            await migrate(fileId)
          } catch (error) {
            failures.push(`${title} ${fileId}：${error.message}`)
            console.error(`  失败 ${fileId}：${error.message}`)
          }
        }
      })
    )
    if (upload && pending.length) writeManifest(manifest)
    return collectChildPages(post)
  }

  const queued = new Set(pages.map(({ pathname }) => pathname))
  for (const page of pages) {
    try {
      for (const child of await processPage(page)) {
        if (queued.has(child.pathname)) continue
        queued.add(child.pathname)
        pages.push({
          pathname: child.pathname,
          title: `${page.title} › ${child.title}`
        })
      }
    } catch (error) {
      failures.push(`${page.title}：${error.message}`)
      console.error(`${page.title}：${error.message}`)
    }
  }

  console.log(
    `\n${dryRun ? '试运行，未上传。可迁移' : '已迁移'} ${done} 张，失败 ${failures.length} 项。`
  )
  if (failures.length) {
    failures.forEach(failure => console.error(`- ${failure}`))
    process.exitCode = 1
  }
}

if (require.main === module) {
  require('@next/env').loadEnvConfig(path.join(__dirname, '../../..'))
  main().catch(error => {
    console.error(`迁移失败：${error.message}`)
    process.exitCode = 1
  })
}
