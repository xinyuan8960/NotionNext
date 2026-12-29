import fs from 'node:fs'
import path from 'node:path'
import { createWebpVariant } from '@/scripts/process-dantawow-images'

const imageCache = new Map()

const getHeroImagePaths = () => {
  const photoDirectory = process.env.DANTAWOW_PREVIEW_PHOTO_DIR
  const defaultDesktopPath = photoDirectory
    ? path.join(photoDirectory, '蛋挞窝小屋 v4.webp')
    : null
  const defaultDesktopImage =
    defaultDesktopPath && fs.existsSync(defaultDesktopPath)
      ? defaultDesktopPath
      : null
  const desktop =
    process.env.DANTAWOW_PREVIEW_HERO_DESKTOP_IMAGE ||
    process.env.DANTAWOW_PREVIEW_HERO_IMAGE ||
    defaultDesktopImage

  return {
    desktop,
    mobile: process.env.DANTAWOW_PREVIEW_HERO_MOBILE_IMAGE || desktop
  }
}

export default async function handler(req, res) {
  if (process.env.NODE_ENV !== 'development') {
    return res.status(404).end()
  }

  const variant = req.query.variant
  if (variant !== 'desktop' && variant !== 'mobile') {
    return res.status(400).json({ error: 'variant must be desktop or mobile' })
  }

  const imagePath = getHeroImagePaths()[variant]
  if (!imagePath) {
    return res
      .status(404)
      .json({ error: 'Preview Hero image is not configured' })
  }

  const resolvedPath = path.resolve(imagePath)
  const stats = fs.statSync(resolvedPath)
  const cacheKey = `${resolvedPath}:${stats.mtimeMs}:${stats.size}`
  let output = imageCache.get(cacheKey)
  if (!output) {
    output = await createWebpVariant(fs.readFileSync(resolvedPath), 2000)
    imageCache.clear()
    imageCache.set(cacheKey, output)
  }

  res.setHeader('Content-Type', 'image/webp')
  res.setHeader('Cache-Control', 'no-store')
  return res.status(200).send(output)
}
