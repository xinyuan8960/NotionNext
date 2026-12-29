import { getTextContent } from 'notion-utils'
import getAllPageIds from '@/lib/db/notion/getAllPageIds'
import {
  normalizeCollection,
  normalizePageBlock,
  normalizeSchema
} from '@/lib/db/notion/normalizeUtil'

// themes/ 下的文件会进入网页包，这里只做解析；读取 Notion 由 pages/index.js 完成

/**
 * 从 Notion Config 的 DANTAWOW_GALLERY（照片墙页面链接）取页面 ID
 */
export const getGalleryPageId = notionConfig => {
  const value = notionConfig?.DANTAWOW_GALLERY
  if (typeof value !== 'string') return null
  // 去掉参数，?v= 后面是视图 ID
  const id = value
    .trim()
    .split(/[?#]/)[0]
    .match(
      /([0-9a-f]{8})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{12})\/?$/i
    )
  return id ? id.slice(1).join('-').toLowerCase() : null
}

const isHttpsUrl = value => /^https:\/\/[^\s/]+\/\S+$/i.test(value)

const readRow = (properties, schema) => {
  const row = {}
  for (const [key, value] of Object.entries(properties || {})) {
    const column = schema[key]
    if (!column) continue
    const name = column.type === 'title' ? '画面描述' : column.name.trim()
    row[name] = getTextContent(value).trim()
  }
  return row
}

/**
 * 把照片墙页面里的数据库转成照片列表；读不到数据时返回空数组。
 */
export const parseGalleryPhotos = recordMap => {
  const blocks = recordMap?.block || {}
  const database = Object.values(blocks)
    .map(normalizePageBlock)
    .find(block => /^collection_view(_page)?$/.test(block?.type))
  if (!database) return []

  const collections = recordMap.collection || {}
  const collectionId =
    database.collection_id ||
    database.format?.collection_pointer?.id ||
    Object.keys(collections)[0]
  const schema = normalizeSchema(
    normalizeCollection(collections[collectionId])?.schema
  )

  const seen = new Set()
  return getAllPageIds(
    recordMap.collection_query,
    collectionId,
    recordMap.collection_view,
    database.view_ids
  )
    .map(id => readRow(normalizePageBlock(blocks[id])?.properties, schema))
    .filter(row => {
      const src = row['图片URL']
      if (row['是否上墙'] !== 'Yes' || !isHttpsUrl(src) || seen.has(src)) {
        return false
      }
      seen.add(src)
      return true
    })
    .map(row => ({
      src: row['图片URL'],
      alt: row['画面描述'] || '',
      caption: row['文案'] || '',
      order: row['排序'] ? Number(row['排序']) : Infinity
    }))
    .sort((a, b) => (a.order === b.order ? 0 : a.order - b.order))
    .map(({ src, alt, caption }) => ({ src, alt, caption }))
}
