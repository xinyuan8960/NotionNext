// 首页按此顺序展示的分类；是否存在、文章归属均以 Notion 数据为准
export const HOME_CATEGORIES = ['摄影', '游记', '随笔']

const toList = value => (Array.isArray(value) ? value : [])

// allNavPages 只带 publishDate 时间戳；按 UTC 输出，保证服务端与浏览器一致
export const formatPublishDate = publishDate => {
  const date = new Date(publishDate)
  return publishDate && !Number.isNaN(date.getTime())
    ? date.toISOString().slice(0, 10)
    : ''
}

const byPublishDateDesc = (a, b) =>
  (Number(new Date(b.publishDate)) || 0) -
  (Number(new Date(a.publishDate)) || 0)

// 核心的 latestPosts 按最后编辑时间排序，首页「最近写下」改按发布日期，最新在前
export const getRecentPosts = (allNavPages, limit = 5) =>
  toList(allNavPages)
    .filter(Boolean)
    .sort(byPublishDateDesc)
    .slice(0, limit)
    .map(post => ({ ...post, publishDay: formatPublishDate(post.publishDate) }))

export const getCategoryColumns = (allNavPages, categoryOptions, limit = 3) => {
  const names = toList(categoryOptions).map(option => option?.name)
  return HOME_CATEGORIES.filter(name => names.includes(name)).map(name => ({
    name,
    posts: toList(allNavPages)
      .filter(post => post?.category === name)
      .sort(byPublishDateDesc)
      .slice(0, limit)
  }))
}

// 精选契约：Notion ext 字段 {"featured": true}。首页暂不展示，保留供后续使用
export const getFeaturedPosts = allNavPages =>
  toList(allNavPages).filter(post => post?.ext?.featured === true)
