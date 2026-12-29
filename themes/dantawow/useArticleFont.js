import { useEffect } from 'react'

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap'

// 站点的 FONT_URL 经字体加载器处理后，分号后的字重会丢失，只剩 300，
// 正文偏细且加粗无效。这里为文章页补上常规与粗体；
// 挂载后再插入，字体服务慢或不可达时不阻塞首屏，回退到系统宋体。
export const useArticleFont = () => {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_HREF}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONT_HREF
    document.head.appendChild(link)
  }, [])
}
