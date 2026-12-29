import Head from 'next/head'
import Image from 'next/image'
import SmartLink from '@/components/SmartLink'
import Comment from '@/components/Comment'
import NotionPage from '@/components/NotionPage'
import ShareBar from '@/components/ShareBar'
import CONFIG from './config'
import gallery from './gallery.json'
import HouseHero from './HouseHero'
import { Style } from './style'

const getSiteTitle = (siteInfo, notionConfig) =>
  [notionConfig?.TITLE, siteInfo?.title].find(
    value =>
      typeof value === 'string' &&
      value.trim() &&
      value !== 'NotionNext BLOG'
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

const SiteHeader = ({ siteTitle }) => {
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

const SiteFrame = ({ children, siteInfo, NOTION_CONFIG }) => {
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
        <SiteHeader siteTitle={siteTitle} />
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

const ArticleList = ({
  posts = [],
  title = '最近写下',
  eyebrow = 'JOURNAL'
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
          <article className='dantawow-article' key={post.id}>
            <SmartLink href={post.href || `/${post.slug}`} prefetch={false}>
              <div className='dantawow-article-meta'>
                {post.category && <span>{post.category}</span>}
                <time>{post.date?.start_date || post.createdTime || ''}</time>
              </div>
              <h3>{post.title}</h3>
              {post.summary && <p>{post.summary}</p>}
            </SmartLink>
          </article>
        ))}
      </div>
    ) : (
      <p className='dantawow-empty-copy'>新文章正在路上。</p>
    )}
  </section>
)

const LayoutBase = ({ children, siteInfo, NOTION_CONFIG }) => (
  <SiteFrame siteInfo={siteInfo} NOTION_CONFIG={NOTION_CONFIG}>
    {children}
  </SiteFrame>
)

const LayoutIndex = ({
  posts = [],
  latestPosts = [],
  categoryOptions = [],
  siteInfo,
  NOTION_CONFIG,
  galleryPhotos = gallery,
  heroImages = null
}) => {
  const siteTitle = getSiteTitle(siteInfo, NOTION_CONFIG)
  const tagline = getSiteTagline(siteInfo, NOTION_CONFIG)
  const categories = categoryOptions.filter(
    category => typeof category?.name === 'string' && category.name.trim()
  )
  const heroPhoto =
    galleryPhotos.find(photo => photo.featured) || galleryPhotos[0]
  const featuredPosts = posts.slice(0, 3)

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
      />
      <ArticleList posts={latestPosts.slice(0, 5)} />
    </main>
  )
}

const LayoutPostList = props => (
  <main className='dantawow-main'>
    <p className='dantawow-eyebrow'>THE JOURNAL</p>
    <h1 className='dantawow-page-title'>文章</h1>
    <ArticleList posts={props.posts || props.latestPosts || []} />
  </main>
)

const LayoutArchive = ({ archivePosts = {} }) => {
  const posts = Object.values(archivePosts).flat()
  return (
    <main className='dantawow-main'>
      <p className='dantawow-eyebrow'>THE JOURNAL</p>
      <h1 className='dantawow-page-title'>文章归档</h1>
      <ArticleList posts={posts} title='所有文章' />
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

const LayoutSlug = ({ post, lock, validPassword }) => (
  <main className='dantawow-main'>
    <article className='dantawow-post'>
      <p className='dantawow-eyebrow'>{post?.category || 'FROM THE JOURNAL'}</p>
      <h1 className='dantawow-page-title'>{post?.title}</h1>
      {lock ? (
        <p>此文章需要密码才能阅读。</p>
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
