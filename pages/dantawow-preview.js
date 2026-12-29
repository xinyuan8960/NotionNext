import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { LayoutIndex } from '@/themes/dantawow'
import photoCopy from '@/themes/dantawow/photo-copy.json'
import {
  collectImages,
  createWebpVariant
} from '@/scripts/process-dantawow-images'

export default function DantawowPreview(props) {
  return <LayoutIndex {...props} />
}

export async function getServerSideProps() {
  if (process.env.NODE_ENV !== 'development') {
    return { notFound: true }
  }

  const photoDirectory = process.env.DANTAWOW_PREVIEW_PHOTO_DIR
  const defaultHeroDesktopPath = photoDirectory
    ? path.join(photoDirectory, '蛋挞窝小屋 v4.webp')
    : null
  const defaultHeroDesktop =
    defaultHeroDesktopPath && fs.existsSync(defaultHeroDesktopPath)
      ? defaultHeroDesktopPath
      : null
  const heroDesktopPath =
    process.env.DANTAWOW_PREVIEW_HERO_DESKTOP_IMAGE ||
    process.env.DANTAWOW_PREVIEW_HERO_IMAGE ||
    defaultHeroDesktop
  const heroMobilePath =
    process.env.DANTAWOW_PREVIEW_HERO_MOBILE_IMAGE || heroDesktopPath
  const getAspectRatio = async imagePath => {
    if (!imagePath) return null
    const output = await createWebpVariant(fs.readFileSync(imagePath), 2000)
    const { width, height } = await sharp(output).metadata()
    return width / height
  }
  const imagePaths = photoDirectory
    ? collectImages(path.resolve(photoDirectory))
        .filter(imagePath => /^B000\d+\.jpe?g$/i.test(path.basename(imagePath)))
        .slice(0, 5)
    : []
  const heroImages = heroDesktopPath
    ? {
        desktop: '/api/dantawow-preview-hero?variant=desktop',
        mobile: '/api/dantawow-preview-hero?variant=mobile',
        aspectRatio: {
          desktop: await getAspectRatio(heroDesktopPath),
          mobile: await getAspectRatio(heroMobilePath)
        }
      }
    : null
  const galleryPhotos = await Promise.all(
    imagePaths.map(async imagePath => {
      const input = fs.readFileSync(imagePath)
      const output = await createWebpVariant(input, 2000)
      const copy = photoCopy[path.parse(imagePath).name] || {
        alt: '蛋挞窝收藏的旅途风景',
        caption: '把路上遇见的风景，认真收进记忆里。'
      }
      return {
        src: `data:image/webp;base64,${output.toString('base64')}`,
        ...copy
      }
    })
  )

  return {
    props: {
      posts: [],
      latestPosts: [],
      galleryPhotos,
      heroImages,
      siteInfo: {
        title: '蛋挞窝',
        description: '品味的展柜：摄影、游记与随笔。',
        icon: '/dantawow-favicon.svg'
      }
    }
  }
}
