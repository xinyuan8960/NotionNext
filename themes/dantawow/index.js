import Head from 'next/head'
import Image from 'next/image'
import BLOG from '@/blog.config'
import SmartLink from '@/components/SmartLink'
import Comment from '@/components/Comment'
import NotionIcon from '@/components/NotionIcon'
import NotionPage from '@/components/NotionPage'
import ShareBar from '@/components/ShareBar'
import { useEffect, useRef, useState } from 'react'
import CONFIG from './config'
import gallery from './gallery.json'
import HouseHero from './HouseHero'
import { Style } from './style'

const getSiteTitle = (siteInfo, notionConfig) =>
  [notionConfig?.TITLE, siteInfo?.title].find(
    value =>
      typeof value === 'string' && value.trim() && value !== 'NotionNext BLOG'
  ) || '蛋挞窝'

const getSiteTagline = (siteInfo, notionConfig) =>
  [
    notionConfig?.DANTAWOW_TAGLINE,
    notionConfig?.DESCRIPTION,
    siteInfo?.description
  ].find(value => typeof value === 'string' && value.trim()) ||
  CONFIG.DANTAWOW_TAGLINE

const EggTartMark = () => (
  <svg
    aria-hidden='true'
    className='dantawow-egg-mark'
    viewBox='0 0 40 40'
    fill='none'
  >
    <path
      d='M6 26.5C7 18 12.3 11 20 11s13 7 14 15.5c.4 3.1-2.1 5.5-5.1 5.5H11.1c-3 0-5.5-2.4-5.1-5.5Z'
      fill='currentColor'
      opacity='.18'
    />
    <path
      d='M7 26.5C8 18 12.5 11 20 11s12 7 13 15.5c.4 3.1-2 5.5-5 5.5H12c-3 0-5.4-2.4-5-5.5Z'
      stroke='currentColor'
      strokeWidth='2'
    />
    <path
      d='M12 22.5c1.6-2.1 4.2-3.2 8-3.2s6.4 1.1 8 3.2'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
    />
    <circle cx='16' cy='25' r='1' fill='currentColor' />
    <circle cx='24' cy='25' r='1' fill='currentColor' />
  </svg>
)

const SiteHeader = ({ siteTitle, customMenu = [] }) => {
  const menuItems = Array.isArray(customMenu) ? customMenu : []

  return (
    <header className='dantawow-header'>
      <SmartLink href='/' className='dantawow-brand' prefetch={false}>
        <EggTartMark />
        <span>{siteTitle}</span>
      </SmartLink>
      <nav aria-label='主导航' className='dantawow-nav'>
        <SmartLink href='/archive' prefetch={false}>
          文章
        </SmartLink>
        <SmartLink href='/about' prefetch={false}>
          关于
        </SmartLink>
        <a href={CONFIG.DANTAWOW_XIAOHONGSHU} target='_blank' rel='noreferrer'>
          小红书
        </a>
        {menuItems.map((item, index) => {
          const label = item.name || item.title
          const subMenus = Array.isArray(item.subMenus) ? item.subMenus : []
          if (!label) return null

          if (subMenus.length) {
            return (
              <details
                className='dantawow-menu-group'
                key={item.id || `${label}-${index}`}
              >
                <summary>{label}</summary>
                <div className='dantawow-menu-submenu'>
                  {subMenus.map(
                    (subMenu, subIndex) =>
                      subMenu.href &&
                      (subMenu.name || subMenu.title) && (
                        <SmartLink
                          href={subMenu.href}
                          target={item.target}
                          key={
                            subMenu.id || subMenu.href || `${label}-${subIndex}`
                          }
                          prefetch={false}
                        >
                          {subMenu.name || subMenu.title}
                        </SmartLink>
                      )
                  )}
                </div>
              </details>
            )
          }

          return item.href ? (
            <SmartLink
              href={item.href}
              target={item.target}
              key={item.id || item.href || `${label}-${index}`}
              prefetch={false}
            >
              {label}
            </SmartLink>
          ) : null
        })}
      </nav>
    </header>
  )
}

const SiteFooter = ({ siteTitle }) => {
  return (
    <footer className='dantawow-footer'>
      <div className='dantawow-footer-note'>
        <EggTartMark />
        <span>蛋挞窝，因家里的猫蛋挞而得名。</span>
      </div>
      <a href={CONFIG.DANTAWOW_XIAOHONGSHU} target='_blank' rel='noreferrer'>
        在小红书找到我
      </a>
      <span className='dantawow-copyright'>
        © {new Date().getFullYear()} {siteTitle}
      </span>
    </footer>
  )
}

const SiteFrame = ({
  children,
  siteInfo,
  NOTION_CONFIG,
  notice,
  customMenu = []
}) => {
  const siteTitle = getSiteTitle(siteInfo, NOTION_CONFIG)

  return (
    <>
      <Head>
        <title>{siteTitle}</title>
        <link rel='icon' href='/dantawow-favicon.svg' type='image/svg+xml' />
        <meta name='theme-color' content='#f8f7f2' />
      </Head>
      <Style />
      <div id='theme-dantawow' className='dantawow-shell'>
        <SiteHeader siteTitle={siteTitle} customMenu={customMenu} />
        {notice?.blockMap && (
          <section
            className='dantawow-notice'
            aria-label='站点公告'
            role='region'
          >
            <NotionPage post={notice} />
          </section>
        )}
        {children}
        <SiteFooter siteTitle={siteTitle} />
      </div>
    </>
  )
}

const PhotoGallery = ({ photos }) => (
  <section className='dantawow-section' aria-labelledby='gallery-title'>
    <div className='dantawow-section-heading'>
      <div>
        <p className='dantawow-eyebrow'>COLLECTED MOMENTS</p>
        <h2 id='gallery-title'>一些喜欢的瞬间</h2>
      </div>
      <span>摄影 · 光线 · 日常</span>
    </div>
    {photos.length ? (
      <div className='dantawow-gallery'>
        {photos.map((photo, index) => (
          <figure className='dantawow-photo' key={photo.src}>
            <div className='dantawow-photo-image'>
              <Image
                src={photo.src}
                alt={photo.alt || '蛋挞窝收藏的摄影作品'}
                fill
                sizes='(max-width: 700px) 50vw, 33vw'
                priority={index === 0}
                unoptimized
              />
            </div>
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>
    ) : (
      <div className='dantawow-gallery-empty'>
        <EggTartMark />
        <p>精选照片正在整理中，第一组作品很快会在这里展出。</p>
      </div>
    )}
  </section>
)

const FullBleedPhoto = ({ photo }) => (
  <section className='dantawow-feature-photo' aria-label='代表作'>
    <div className='dantawow-feature-photo-frame'>
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt || '蛋挞窝的代表摄影作品'}
          fill
          sizes='100vw'
          priority
          unoptimized
        />
      ) : (
        <div className='dantawow-feature-photo-placeholder' />
      )}
      <div className='dantawow-feature-photo-shade' />
      <div className='dantawow-feature-photo-copy'>
        <p className='dantawow-eyebrow'>A POSTCARD FROM OUT THERE</p>
        <h2>
          把远方，
          <br />
          带回家。
        </h2>
        <span className='dantawow-berry-block'>摄影 · 旅行 · 日常</span>
      </div>
      {photo?.caption && (
        <p className='dantawow-feature-photo-caption'>{photo.caption}</p>
      )}
    </div>
  </section>
)

const FavoriteThings = () => (
  <section
    className='dantawow-section dantawow-favorites'
    id='things-i-love'
    aria-labelledby='favorites-title'
  >
    <div className='dantawow-section-heading'>
      <div>
        <p className='dantawow-eyebrow'>THINGS I KEEP CLOSE</p>
        <h2 id='favorites-title'>我喜欢的东西</h2>
      </div>
      <span>慢慢收藏中</span>
    </div>
    <div className='dantawow-favorites-placeholder'>
      <span>一本反复翻开的书</span>
      <span>一件陪伴日常的器物</span>
      <span>一个想再去一次的地方</span>
      <p>喜欢的书、器物和小小念头，会在这里慢慢住下来。</p>
    </div>
  </section>
)

const getArticleDate = post =>
  post?.date?.start_date || post?.publishDay || post?.createdTime || ''
const getArticleHref = post => post?.href || `/${post?.slug || ''}`
const getAuthorName = notionConfig =>
  notionConfig?.AUTHOR || BLOG.AUTHOR || '蛋挞窝'

const ArticleCard = ({ post, author }) => (
  <article className='dantawow-article' key={post.id}>
    {post.pageCoverThumbnail && (
      <div className='dantawow-article-cover'>
        <SmartLink href={getArticleHref(post)} prefetch={false}>
          <Image
            src={post.pageCoverThumbnail}
            alt={`${post.title} 封面`}
            fill
            sizes='(max-width: 700px) 100vw, 50vw'
            unoptimized
          />
        </SmartLink>
      </div>
    )}
    <div className='dantawow-article-content'>
      <div className='dantawow-article-meta'>
        {post.category && (
          <SmartLink href={`/category/${encodeURIComponent(post.category)}`}>
            {post.category}
          </SmartLink>
        )}
        {getArticleDate(post) && (
          <time dateTime={getArticleDate(post)}>{getArticleDate(post)}</time>
        )}
      </div>
      <h3>
        <SmartLink href={getArticleHref(post)} prefetch={false}>
          <NotionIcon icon={post.pageIcon} />
          {post.title}
        </SmartLink>
      </h3>
      <div className='dantawow-article-byline'>
        <span>作者：{author}</span>
        {post.tags?.length > 0 && (
          <div className='dantawow-article-tags' aria-label='文章标签'>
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
      {post.summary && (
        <p className='dantawow-article-summary'>{post.summary}</p>
      )}
    </div>
  </article>
)

const ArticleList = ({
  posts = [],
  title = '最近写下',
  eyebrow = 'JOURNAL',
  author,
  emptyMessage = '新文章正在路上。'
}) => (
  <section className='dantawow-section' aria-label={title}>
    <div className='dantawow-section-heading'>
      <div>
        <p className='dantawow-eyebrow'>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <SmartLink
        href='/archive'
        className='dantawow-text-link'
        prefetch={false}
      >
        所有文章 →
      </SmartLink>
    </div>
    {posts.length ? (
      <div className='dantawow-article-list'>
        {posts.map(post => (
          <ArticleCard post={post} author={author} key={post.id} />
        ))}
      </div>
    ) : (
      <p className='dantawow-empty-copy'>{emptyMessage}</p>
    )}
  </section>
)

const LayoutBase = ({
  children,
  siteInfo,
  NOTION_CONFIG,
  notice,
  customMenu
}) => (
  <SiteFrame
    siteInfo={siteInfo}
    NOTION_CONFIG={NOTION_CONFIG}
    notice={notice}
    customMenu={customMenu}
  >
    {children}
  </SiteFrame>
)

const LayoutIndex = ({
  latestPosts = [],
  allNavPages = [],
  categoryOptions = [],
  siteInfo,
  NOTION_CONFIG,
  galleryPhotos = gallery,
  heroImages = null
}) => {
  const siteTitle = getSiteTitle(siteInfo, NOTION_CONFIG)
  const tagline = getSiteTagline(siteInfo, NOTION_CONFIG)
  const categories = (
    Array.isArray(categoryOptions) ? categoryOptions : []
  ).filter(
    category => typeof category?.name === 'string' && category.name.trim()
  )
  const heroPhoto =
    galleryPhotos.find(photo => photo.featured) || galleryPhotos[0]
  const featuredPosts = (Array.isArray(allNavPages) ? allNavPages : []).filter(
    post => post.ext?.featured === true
  )
  const author = getAuthorName(NOTION_CONFIG)

  return (
    <main className='dantawow-main dantawow-home'>
      <HouseHero
        siteTitle={siteTitle}
        tagline={tagline}
        heroImages={heroImages}
      />

      <section className='dantawow-category-section' aria-label='内容分类'>
        {categories.map((category, index) => (
          <SmartLink
            href={`/category/${encodeURIComponent(category.name)}`}
            className='dantawow-category'
            key={category.id || category.name}
            prefetch={false}
          >
            <span className='dantawow-category-number'>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className='dantawow-category-name'>{category.name}</span>
            <span className='dantawow-category-note'>
              {category.count} 篇文章
            </span>
            <span className='dantawow-category-arrow' aria-hidden='true'>
              ↗
            </span>
          </SmartLink>
        ))}
      </section>

      <FullBleedPhoto photo={heroPhoto} />
      <FavoriteThings />
      <PhotoGallery photos={galleryPhotos} />
      <ArticleList
        posts={featuredPosts}
        title='精选文章'
        eyebrow='SELECTED NOTES'
        author={author}
        emptyMessage='还没有标记为精选的文章。'
      />
      <ArticleList posts={latestPosts.slice(0, 5)} author={author} />
    </main>
  )
}

const LayoutPostList = props => (
  <main className='dantawow-main'>
    <p className='dantawow-eyebrow'>THE JOURNAL</p>
    <h1 className='dantawow-page-title'>文章</h1>
    <ArticleList
      posts={props.posts || props.latestPosts || []}
      author={getAuthorName(props.NOTION_CONFIG)}
    />
  </main>
)

const LayoutArchive = ({ archivePosts = {} }) => {
  const archiveGroups = Object.entries(archivePosts || {})
  return (
    <main className='dantawow-main'>
      <p className='dantawow-eyebrow'>THE JOURNAL</p>
      <h1 className='dantawow-page-title'>文章归档</h1>
      {archiveGroups.length ? (
        <div className='dantawow-archive'>
          {archiveGroups.map(([month, posts]) => (
            <section className='dantawow-archive-month' id={month} key={month}>
              <h2>{month}</h2>
              <ul>
                {posts.map(post => (
                  <li key={post.id}>
                    <time dateTime={getArticleDate(post)}>
                      {post.date?.start_date || post.publishDay || ''}
                    </time>
                    <SmartLink href={getArticleHref(post)} prefetch={false}>
                      <NotionIcon icon={post.pageIcon} />
                      {post.title}
                    </SmartLink>
                    {post.category && (
                      <SmartLink
                        href={`/category/${encodeURIComponent(post.category)}`}
                        className='dantawow-archive-category'
                        prefetch={false}
                      >
                        {post.category}
                      </SmartLink>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className='dantawow-empty-copy'>暂时没有归档文章。</p>
      )}
    </main>
  )
}

const LayoutCategoryIndex = ({ categoryOptions = [] }) => (
  <main className='dantawow-main'>
    <p className='dantawow-eyebrow'>BROWSE BY THEME</p>
    <h1 className='dantawow-page-title'>内容分类</h1>
    <div className='dantawow-category-list'>
      {categoryOptions.map(category => (
        <SmartLink
          href={`/category/${encodeURIComponent(category.name)}`}
          key={category.name}
          prefetch={false}
        >
          {category.name} <span>{category.count}</span>
        </SmartLink>
      ))}
    </div>
  </main>
)

const LayoutTagIndex = ({ tagOptions = [] }) => (
  <main className='dantawow-main'>
    <p className='dantawow-eyebrow'>BROWSE BY TAG</p>
    <h1 className='dantawow-page-title'>标签</h1>
    <div className='dantawow-category-list'>
      {tagOptions.map(tag => (
        <SmartLink
          href={`/tag/${encodeURIComponent(tag.name)}`}
          key={tag.name}
          prefetch={false}
        >
          {tag.name} <span>{tag.count}</span>
        </SmartLink>
      ))}
    </div>
  </main>
)

const ArticleInfo = ({ post, author }) => {
  const articleDate = post?.publishDay || getArticleDate(post)
  const lastEditedDate = post?.lastEditedDay || ''

  return (
    <header className='dantawow-article-info'>
      <p className='dantawow-eyebrow'>{post?.category || 'FROM THE JOURNAL'}</p>
      <h1 className='dantawow-page-title'>
        <NotionIcon icon={post?.pageIcon} />
        {post?.title}
      </h1>
      {post?.type !== 'Page' && (
        <>
          <div className='dantawow-article-info-meta'>
            <span>作者：{author}</span>
            {articleDate && (
              <span>
                发布于{' '}
                <time dateTime={getArticleDate(post)}>{articleDate}</time>
              </span>
            )}
            {post?.category && (
              <SmartLink
                href={`/category/${encodeURIComponent(post.category)}`}
                prefetch={false}
              >
                {post.category}
              </SmartLink>
            )}
            {lastEditedDate && <span>更新于 {lastEditedDate}</span>}
          </div>
          {post?.tags?.length > 0 && (
            <div className='dantawow-article-tags' aria-label='文章标签'>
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
        </>
      )}
    </header>
  )
}

const ArticleLock = ({ validPassword }) => {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const passwordRef = useRef(null)

  useEffect(() => {
    passwordRef.current?.focus()
  }, [])

  const submitPassword = event => {
    event.preventDefault()
    setError('')
    if (typeof validPassword !== 'function') {
      setError('密码验证暂不可用，请刷新后重试。')
      return
    }
    if (!validPassword(password)) {
      setError('密码不正确，请重试。')
    }
  }

  return (
    <form className='dantawow-article-lock' onSubmit={submitPassword}>
      <h2>这篇文章设有密码</h2>
      <p>输入密码后即可继续阅读。</p>
      <div className='dantawow-password-field'>
        <label className='dantawow-sr-only' htmlFor='dantawow-password'>
          文章密码
        </label>
        <input
          autoComplete='current-password'
          id='dantawow-password'
          onChange={event => setPassword(event.target.value)}
          ref={passwordRef}
          type='password'
          value={password}
        />
        <button type='submit'>解锁文章</button>
      </div>
      {error && (
        <p className='dantawow-password-error' role='alert'>
          {error}
        </p>
      )}
    </form>
  )
}

const LayoutSlug = ({ post, lock, validPassword, NOTION_CONFIG }) => (
  <main className='dantawow-main'>
    <article className='dantawow-post'>
      <ArticleInfo post={post} author={getAuthorName(NOTION_CONFIG)} />
      {lock ? (
        <ArticleLock validPassword={validPassword} />
      ) : (
        <>
          <div id='article-wrapper'>
            <NotionPage post={post} />
          </div>
          <ShareBar post={post} />
          <Comment frontMatter={post} validPassword={validPassword} />
        </>
      )}
    </article>
  </main>
)

const Layout404 = () => (
  <main className='dantawow-main'>
    <div className='dantawow-not-found'>
      <EggTartMark />
      <p className='dantawow-eyebrow'>PAGE NOT FOUND</p>
      <h1>这里暂时没有东西。</h1>
      <SmartLink href='/' className='dantawow-button' prefetch={false}>
        回到展柜
      </SmartLink>
    </div>
  </main>
)

export {
  Layout404,
  LayoutArchive,
  LayoutBase,
  LayoutCategoryIndex,
  LayoutIndex,
  LayoutPostList,
  LayoutSearch,
  LayoutSlug,
  LayoutTagIndex,
  CONFIG as THEME_CONFIG
}

function LayoutSearch(props) {
  return <LayoutPostList {...props} />
}
