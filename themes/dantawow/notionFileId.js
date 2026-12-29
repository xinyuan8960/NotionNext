// 页面（浏览器/服务端）与迁移脚本（Node）共用，因此使用 CommonJS
const UUID = '[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}'
const PATTERNS = [
  new RegExp(`attachment:(${UUID}):`, 'i'),
  new RegExp(
    `prod-files-secure\\.s3[^/]*\\.amazonaws\\.com/${UUID}/(${UUID})/`,
    'i'
  ),
  new RegExp(`file\\.notion\\.(?:com|so)/f/f/${UUID}/(${UUID})/`, 'i'),
  new RegExp(`secure\\.notion-static\\.com/(${UUID})/`, 'i')
]

/**
 * 从 Notion 图片地址中取出文件 ID；同一张图的各种地址形式得到同一个 ID。
 * 在 Notion 里换图会产生新 ID，因此不会误用旧图。非 Notion 上传的图片返回 null。
 */
const getNotionFileId = url => {
  if (typeof url !== 'string') return null
  // 只还原地址结构用到的字符，避免文件名里的 % 导致整体解码报错
  const text = url.replace(/%3A/gi, ':').replace(/%2F/gi, '/')
  for (const pattern of PATTERNS) {
    const match = text.match(pattern)
    if (match) return match[1].toLowerCase()
  }
  return null
}

module.exports = { getNotionFileId }
