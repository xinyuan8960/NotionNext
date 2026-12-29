import { getNotionFileId } from '@/themes/dantawow/notionFileId'
import {
  localizeImageUrl,
  localizePostImages
} from '@/themes/dantawow/notionImages'

const SPACE = 'aaaaaaaa-4e55-4870-8b31-2d9c20f11ae6'
const FILE = '83519617-21aa-4a62-b8ad-d27d5bbcecf9'
const OTHER = '93519617-21aa-4a62-b8ad-d27d5bbcecf9'
const R2 = 'https://img.example.com/notion/a.webp'
const images = { [FILE]: R2 }
const s3 = `https://prod-files-secure.s3.us-west-2.amazonaws.com/${SPACE}/${FILE}/a.heic`

describe('getNotionFileId', () => {
  it.each([
    `attachment:${FILE}:截屏 100%.png`,
    s3,
    `https://file.notion.com/f/f/${SPACE}/${FILE}/a.png?table=block&id=${OTHER}`,
    `https://www.notion.so/image/${encodeURIComponent(s3)}?table=block&id=${OTHER}`,
    `https://www.notion.so/image/attachment%3A${FILE}%3Aa.jpg?id=${OTHER}`
  ])('reads the file id from %s', url => {
    expect(getNotionFileId(url)).toBe(FILE)
  })

  it('ignores images that are not Notion uploads', () => {
    expect(getNotionFileId('https://images.unsplash.com/photo-1')).toBeNull()
    expect(getNotionFileId(undefined)).toBeNull()
  })
})

describe('localizePostImages', () => {
  const post = {
    pageCover: s3,
    blockMap: {
      block: {
        one: {
          value: {
            id: 'one',
            type: 'image',
            properties: { source: [[s3]], caption: [['c']] },
            format: { block_width: 9 }
          }
        },
        two: {
          value: {
            id: 'two',
            type: 'image',
            properties: { source: [[`attachment:${OTHER}:b.png`]] }
          }
        },
        text: { value: { id: 'text', type: 'text' } }
      },
      signed_urls: { one: 'signed-1', two: 'signed-2' }
    }
  }

  it('replaces only migrated images and keeps the input intact', () => {
    const before = JSON.stringify(post)
    const result = localizePostImages(post, images)
    const { block, signed_urls: signedUrls } = result.blockMap
    expect(result.pageCover).toBe(R2)
    expect(block.one.value.properties).toEqual({
      source: [[R2]],
      caption: [['c']]
    })
    expect(block.one.value.format.block_width).toBe(9)
    expect(block.two).toBe(post.blockMap.block.two)
    expect(signedUrls).toEqual({ two: 'signed-2' })
    expect(JSON.stringify(post)).toBe(before)
  })

  it('tolerates locked or missing posts', () => {
    expect(localizePostImages(null, images)).toBeNull()
    expect(localizePostImages({ title: 'x' }, images).title).toBe('x')
    expect(localizeImageUrl('/local.png', images)).toBe('/local.png')
  })
})
