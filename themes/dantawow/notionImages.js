import notionImages from './notion-images.json'
import { getNotionFileId } from './notionFileId'

/**
 * 已迁移到 R2 的 Notion 图片返回 R2 地址，其余原样返回。
 * 对照表由 .tools/migrate-notion-images.js 生成。
 */
export const localizeImageUrl = (url, images = notionImages) =>
  images[getNotionFileId(url)] || url

/**
 * 替换文章封面与正文图片，返回新对象，不修改传入的数据。
 */
export const localizePostImages = (post, images = notionImages) => {
  if (!post) return post

  const pageCover = localizeImageUrl(post.pageCover, images)
  const block = post.blockMap?.block
  if (!block) return { ...post, pageCover }

  const nextBlock = { ...block }
  const signedUrls = { ...post.blockMap.signed_urls }

  for (const [id, entry] of Object.entries(block)) {
    const value = entry?.value
    const source = value?.properties?.source?.[0]?.[0]
    if (value?.type !== 'image' || !source) continue

    const localized = localizeImageUrl(source, images)
    if (localized === source) continue

    // 渲染器优先使用 signed_urls，必须一并移除
    delete signedUrls[id]
    delete signedUrls[value.id]
    nextBlock[id] = {
      ...entry,
      value: {
        ...value,
        properties: { ...value.properties, source: [[localized]] },
        format: { ...value.format, display_source: localized }
      }
    }
  }

  return {
    ...post,
    pageCover,
    blockMap: { ...post.blockMap, block: nextBlock, signed_urls: signedUrls }
  }
}
