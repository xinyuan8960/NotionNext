import Image from 'next/image'
import { useEffect, useState } from 'react'
import NotionIcon from '@/components/NotionIcon'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'

// 无封面时按文章固定取棕或苔绿，同一篇文章每次颜色一致
const getFallbackTone = post => {
  const seed = String(post?.id || post?.title || '')
  const sum = [...seed].reduce((total, char) => total + char.charCodeAt(0), 0)
  return sum % 2 ? 'moss' : 'brown'
}

export default function ArticleHero({ post }) {
  const cover = post?.pageCover
  const [failedCover, setFailedCover] = useState(null)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!post) return null

  const showCover = cover && failedCover !== cover
  const isPost = post.type !== 'Page'
  const showViews = String(siteConfig('ANALYTICS_BUSUANZI_ENABLE')) === 'true'

  return (
    <header
      className={`dantawow-article-hero dantawow-article-hero--${getFallbackTone(post)}`}
    >
      {showCover && (
        <>
          <Image
            // 挂载后重建一次，补上水合前就已触发的加载失败事件
            key={mounted ? 'client' : 'server'}
            src={cover}
            alt=''
            fill
            priority
            unoptimized
            sizes='100vw'
            onError={() => setFailedCover(cover)}
          />
          <div className='dantawow-article-hero-shade' aria-hidden='true' />
        </>
      )}
      <div className='dantawow-article-hero-copy'>
        {post.category && (
          <SmartLink
            href={`/category/${encodeURIComponent(post.category)}`}
            className='dantawow-article-hero-category'
            prefetch={false}
          >
            {post.category}
          </SmartLink>
        )}
        <h1>
          <NotionIcon icon={post.pageIcon} />
          {post.title}
        </h1>
        {isPost && (
          <div className='dantawow-article-hero-meta'>
            {post.publishDay && <span>发布于 {post.publishDay}</span>}
            {post.lastEditedDay && <span>更新于 {post.lastEditedDay}</span>}
            {showViews && (
              <span className='hidden busuanzi_container_page_pv'>
                <span className='busuanzi_value_page_pv' /> 次阅读
              </span>
            )}
          </div>
        )}
        {isPost && post.tags?.length > 0 && (
          <div className='dantawow-article-hero-tags' aria-label='文章标签'>
            {post.tags.map(tag => (
              <SmartLink
                href={`/tag/${encodeURIComponent(tag)}`}
                key={tag}
                prefetch={false}
              >
                {tag}
              </SmartLink>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
