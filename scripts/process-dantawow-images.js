#!/usr/bin/env node

const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')
const photoCopy = require('../themes/dantawow/photo-copy.json')

const MAX_FILE_SIZE = 600 * 1024
const QUALITY = 80
const VARIANTS = [
  { name: 'albums', maxDimension: 2000 },
  { name: 'articles', maxDimension: 1200 }
]
const SUPPORTED_EXTENSIONS = new Set([
  '.avif',
  '.jpeg',
  '.jpg',
  '.png',
  '.tif',
  '.tiff',
  '.webp'
])

const collectImages = directory => {
  const images = []
  const visit = currentDirectory => {
    for (const entry of fs.readdirSync(currentDirectory, {
      withFileTypes: true
    })) {
      const fullPath = path.join(currentDirectory, entry.name)
      if (entry.isDirectory()) {
        visit(fullPath)
      } else if (
        entry.isFile() &&
        SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      ) {
        images.push(fullPath)
      }
    }
  }

  visit(directory)
  return images.sort((left, right) => left.localeCompare(right))
}

const createWebpVariant = async (input, maxDimension) => {
  let dimension = maxDimension
  while (dimension >= 320) {
    const output = await sharp(input)
      .rotate()
      .resize({
        width: dimension,
        height: dimension,
        fit: 'inside',
        withoutEnlargement: true
      })
      .webp({ quality: QUALITY, effort: 5 })
      .toBuffer()

    if (output.length < MAX_FILE_SIZE) {
      return output
    }
    dimension = Math.floor(dimension * 0.9)
  }

  throw new Error(
    `Could not reduce the image below ${MAX_FILE_SIZE} bytes at WebP quality ${QUALITY}.`
  )
}

const getObjectKey = (variant, relativePath, input) => {
  const baseName = path
    .parse(relativePath)
    .name.normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const shortName = baseName || 'photo'
  const digest = crypto
    .createHash('sha256')
    .update(relativePath)
    .update(input)
    .digest('hex')
    .slice(0, 12)
  return `${variant}/${shortName}-${digest}.webp`
}

const readR2Config = () => {
  const required = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY']
  const missing = required.filter(name => !process.env[name])
  if (missing.length) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    )
  }

  return {
    accountId: process.env.R2_ACCOUNT_ID,
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    bucket: process.env.R2_BUCKET_NAME || 'dantawow-images',
    publicBaseUrl: (
      process.env.R2_PUBLIC_BASE_URL || 'https://img.dantawow.com'
    ).replace(/\/+$/, '')
  }
}

const createR2Client = (s3, r2) =>
  new s3.S3Client({
    region: 'auto',
    endpoint: `https://${r2.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: r2.accessKeyId,
      secretAccessKey: r2.secretAccessKey
    },
    requestChecksumCalculation: 'WHEN_REQUIRED',
    responseChecksumValidation: 'WHEN_REQUIRED'
  })

const writeGalleryManifest = entries => {
  const manifestPath = path.resolve(
    __dirname,
    '../themes/dantawow/gallery.json'
  )
  const existing = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  const bySource = new Map(existing.map(photo => [photo.src, photo]))
  entries.forEach(photo => bySource.set(photo.src, photo))

  const temporaryPath = `${manifestPath}.${process.pid}.tmp`
  fs.writeFileSync(
    temporaryPath,
    `${JSON.stringify([...bySource.values()], null, 2)}\n`
  )
  fs.renameSync(temporaryPath, manifestPath)
}

const main = async () => {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const inputDirectory = args.find(argument => !argument.startsWith('--'))
  if (
    !inputDirectory ||
    args.some(
      argument => !['--dry-run'].includes(argument) && argument.startsWith('--')
    )
  ) {
    throw new Error(
      'Usage: node scripts/process-dantawow-images.js <folder> [--dry-run]'
    )
  }

  const resolvedDirectory = path.resolve(inputDirectory)
  if (
    !fs.existsSync(resolvedDirectory) ||
    !fs.statSync(resolvedDirectory).isDirectory()
  ) {
    throw new Error(
      `Image folder does not exist or is not a directory: ${resolvedDirectory}`
    )
  }

  const images = collectImages(resolvedDirectory)
  if (!images.length) {
    throw new Error(`No supported images found in ${resolvedDirectory}`)
  }

  const r2 = dryRun ? null : readR2Config()
  const s3 = r2 ? require('@aws-sdk/client-s3') : null
  const client = r2 ? createR2Client(s3, r2) : null
  const galleryEntries = []

  for (const imagePath of images) {
    const input = fs.readFileSync(imagePath)
    const relativePath = path.relative(resolvedDirectory, imagePath)
    const copy = photoCopy[path.parse(imagePath).name] || {
      alt: '蛋挞窝收藏的旅途风景',
      caption: '把路上遇见的风景，认真收进记忆里。'
    }
    const urls = {}

    for (const variant of VARIANTS) {
      const output = await createWebpVariant(input, variant.maxDimension)
      if (dryRun) {
        console.log(
          `OK ${relativePath} (${variant.name}, ${output.length} bytes)`
        )
        continue
      }

      const key = getObjectKey(variant.name, relativePath, input)
      await client.send(
        new s3.PutObjectCommand({
          Bucket: r2.bucket,
          Key: key,
          Body: output,
          ContentType: 'image/webp',
          CacheControl: 'public, max-age=31536000, immutable'
        })
      )
      urls[variant.name] = `${r2.publicBaseUrl}/${key
        .split('/')
        .map(encodeURIComponent)
        .join('/')}`
    }

    if (!dryRun) {
      galleryEntries.push({
        src: urls.albums,
        alt: copy.alt,
        caption: copy.caption,
        ...(copy.featured ? { featured: true } : {})
      })
      console.log(`Uploaded ${relativePath}`)
      console.log(`  相册: ${urls.albums}`)
      console.log(`  文章: ${urls.articles}`)
      console.log(`  Markdown: ![${copy.alt}](${urls.articles})`)
    }
  }

  if (!dryRun) {
    writeGalleryManifest(galleryEntries)
    console.log(
      `Added ${galleryEntries.length} photo(s) to themes/dantawow/gallery.json`
    )
  }
}

if (require.main === module) {
  require('@next/env').loadEnvConfig(process.cwd())
  main()
    .then(() => process.exit(0))
    .catch(error => {
      console.error(`Image processing failed: ${error.message}`)
      process.exit(1)
    })
}

module.exports = {
  collectImages,
  createR2Client,
  createWebpVariant,
  getObjectKey,
  readR2Config
}
