#!/usr/bin/env node

const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')
const {
  createR2Client,
  createWebpVariant,
  readR2Config
} = require('./process-dantawow-images')

const main = async () => {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const imagePaths = args.filter(argument => !argument.startsWith('--'))
  if (
    imagePaths.length !== 2 ||
    args.some(
      argument => !['--dry-run'].includes(argument) && argument.startsWith('--')
    )
  ) {
    throw new Error(
      'Usage: node scripts/upload-dantawow-hero.js <landscape-image> <portrait-image> [--dry-run]'
    )
  }

  const variants = await Promise.all(
    imagePaths.map(async (imagePath, index) => {
      const name = index === 0 ? 'desktop' : 'mobile'
      const resolvedPath = path.resolve(imagePath)
      if (!fs.existsSync(resolvedPath) || !fs.statSync(resolvedPath).isFile()) {
        throw new Error(
          `Hero ${name} image does not exist or is not a file: ${resolvedPath}`
        )
      }

      const output = await createWebpVariant(
        fs.readFileSync(resolvedPath),
        2000
      )
      const { width, height } = await sharp(output).metadata()
      if (
        (name === 'desktop' && width <= height) ||
        (name === 'mobile' && height <= width)
      ) {
        throw new Error(
          `Expected a ${name === 'desktop' ? 'landscape' : 'portrait'} image for the ${name} artwork: ${resolvedPath}`
        )
      }

      console.log(
        `OK ${name}: ${path.basename(resolvedPath)} (${width}x${height}, ${output.length} bytes, WebP quality 80)`
      )
      return { name, output, width, height }
    })
  )

  if (dryRun) return

  const r2 = readR2Config()
  const s3 = require('@aws-sdk/client-s3')
  const client = createR2Client(s3, r2)
  const digest = crypto
    .createHash('sha256')
    .update(variants[0].output)
    .update(variants[1].output)
    .digest('hex')
    .slice(0, 16)
  const urls = {}

  for (const variant of variants) {
    const key = `hero/${digest}-${variant.name}.webp`
    await client.send(
      new s3.PutObjectCommand({
        Bucket: r2.bucket,
        Key: key,
        Body: variant.output,
        ContentType: 'image/webp',
        CacheControl: 'public, max-age=31536000, immutable'
      })
    )
    urls[variant.name] = `${r2.publicBaseUrl}/${key}`
    console.log(`Uploaded ${variant.name}: ${urls[variant.name]}`)
  }

  console.log(`NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_DESKTOP=${urls.desktop}`)
  console.log(`NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_MOBILE=${urls.mobile}`)
  console.log(
    `NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_DESKTOP_ASPECT_RATIO=${(
      variants[0].width / variants[0].height
    ).toFixed(6)}`
  )
  console.log(
    `NEXT_PUBLIC_DANTAWOW_HERO_IMAGE_MOBILE_ASPECT_RATIO=${(
      variants[1].width / variants[1].height
    ).toFixed(6)}`
  )
}

if (require.main === module) {
  require('@next/env').loadEnvConfig(process.cwd())
  main().catch(error => {
    console.error(`Hero image upload failed: ${error.message}`)
    process.exit(1)
  })
}
