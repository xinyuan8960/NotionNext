const sharp = require('sharp')
const { createWebpVariant } = require('../../scripts/process-dantawow-images')

const testImages = [
  { width: 3200, height: 2100, color: { r: 176, g: 133, b: 101 } },
  { width: 2400, height: 3600, color: { r: 112, g: 124, b: 91 } },
  { width: 900, height: 600, color: { r: 136, g: 90, b: 111 } },
  { width: 1600, height: 1600, color: { r: 199, g: 184, b: 162 } },
  { width: 4000, height: 2600, color: { r: 126, g: 115, b: 96 } }
]

describe('Dantawow image processing', () => {
  test.each(testImages)(
    'creates safe WebP variants for a $width x $height photo',
    async ({ width, height, color }) => {
      const input = await sharp({
        create: { width, height, channels: 3, background: color }
      })
        .jpeg()
        .toBuffer()

      for (const maxDimension of [2000, 1200]) {
        const output = await createWebpVariant(input, maxDimension)
        const metadata = await sharp(output).metadata()

        expect(metadata.format).toBe('webp')
        expect(Math.max(metadata.width, metadata.height)).toBeLessThanOrEqual(
          maxDimension
        )
        expect(output.length).toBeLessThan(600 * 1024)
        expect(metadata.exif).toBeUndefined()
      }
    }
  )
})
