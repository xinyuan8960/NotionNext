import { useEffect, useState } from 'react'
import Image from 'next/image'
import SmartLink from '@/components/SmartLink'
import CONFIG from './config'
import hotspots from './house-hotspots.json'
import HouseSnow from './HouseSnow'

const HOTSPOT_GUIDE_ORDER = ['bookshelf', 'map', 'fireplace', 'camera', 'cat']

const getHotspotStyle = area => ({
  left: `${area.x}%`,
  top: `${area.y}%`,
  width: `${area.width}%`,
  height: `${area.height}%`,
  transform: 'translate(-50%, -50%)'
})

const getIndicatorStyle = point => ({
  left: `${point.x}%`,
  top: `${point.y}%`
})

const ResponsiveImage = ({
  desktopImage,
  mobileImage,
  alt,
  className,
  sizes
}) => (
  <picture className={className}>
    {mobileImage && <source media='(max-width: 700px)' srcSet={mobileImage} />}
    <Image
      src={desktopImage}
      alt={alt}
      fill
      loading='eager'
      unoptimized
      sizes={sizes}
      className='dantawow-house-image'
    />
  </picture>
)

const HotspotLink = ({
  id,
  area,
  href,
  label,
  className,
  ariaLabel,
  guidingHotspot
}) => (
  <>
    <SmartLink
      href={href}
      className={`dantawow-house-hotspot ${className}`}
      aria-label={ariaLabel}
      prefetch={false}
      style={getHotspotStyle(area)}
    />
    <span
      className={`dantawow-house-hotspot-indicator${
        guidingHotspot === id ? ' is-guiding' : ''
      }`}
      style={getIndicatorStyle(area.indicator || area)}
      aria-hidden='true'
    >
      <span className='dantawow-house-hotspot-label'>{label}</span>
    </span>
  </>
)

const FireplaceHotspot = ({
  area,
  glowArea,
  isLit,
  onToggle,
  guidingHotspot
}) => (
  <>
    <div
      className={`dantawow-house-fire-effect${isLit ? ' is-lit' : ''}`}
      style={getHotspotStyle(glowArea)}
      aria-hidden='true'
    >
      <span className='dantawow-house-fire-dim' />
      <span className='dantawow-house-fire-glow dantawow-house-fire-glow--one' />
      <span className='dantawow-house-fire-glow dantawow-house-fire-glow--two' />
      <span className='dantawow-house-embers'>
        <span />
        <span />
        <span />
      </span>
    </div>
    <button
      type='button'
      className='dantawow-house-hotspot dantawow-house-hotspot--fireplace'
      style={getHotspotStyle(area)}
      aria-label={isLit ? '关闭壁炉火焰' : '点燃壁炉'}
      aria-pressed={isLit}
      onClick={onToggle}
    />
    <span
      className={`dantawow-house-hotspot-indicator${
        guidingHotspot === 'fireplace' ? ' is-guiding' : ''
      }`}
      style={getIndicatorStyle(area)}
      aria-hidden='true'
    >
      <span className='dantawow-house-hotspot-label'>
        {isLit ? '关火' : '点火'}
      </span>
    </span>
  </>
)

const RoomHotspots = ({ layout, fireOn, onFireToggle, guidingHotspot }) => (
  <>
    <HotspotLink
      id='bookshelf'
      area={layout.bookshelf}
      href='/category/%E9%9A%8F%E7%AC%94'
      label='随笔'
      className='dantawow-house-hotspot--bookshelf'
      ariaLabel='书架：前往随笔'
      guidingHotspot={guidingHotspot}
    />
    <HotspotLink
      id='camera'
      area={layout.camera}
      href='/category/%E6%91%84%E5%BD%B1'
      label='摄影'
      className='dantawow-house-hotspot--camera'
      ariaLabel='茶几上的相机：前往摄影'
      guidingHotspot={guidingHotspot}
    />
    <HotspotLink
      id='map'
      area={layout.map}
      href='/category/%E6%B8%B8%E8%AE%B0'
      label='游记'
      className='dantawow-house-hotspot--map'
      ariaLabel='墙上的地图：前往游记'
      guidingHotspot={guidingHotspot}
    />
    <HotspotLink
      id='cat'
      area={layout.cat}
      href='/about'
      label='关于'
      className='dantawow-house-hotspot--cat'
      ariaLabel='地毯上的猫蛋挞：前往关于页'
      guidingHotspot={guidingHotspot}
    />
    <FireplaceHotspot
      area={layout.fireplace}
      glowArea={layout.fireplaceGlow}
      isLit={fireOn}
      onToggle={onFireToggle}
      guidingHotspot={guidingHotspot}
    />
  </>
)

const HeroCopy = ({ siteTitle, tagline }) => (
  <div className='dantawow-house-copy'>
    <p className='dantawow-eyebrow'>A SMALL HOUSE FOR BIG FEELINGS</p>
    <h1 id='house-title'>{siteTitle}</h1>
    <p>{tagline}</p>
  </div>
)

export default function HouseHero({ siteTitle, tagline, heroImages }) {
  const [fireOn, setFireOn] = useState(true)
  const [guidingHotspot, setGuidingHotspot] = useState(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return undefined

    let guideTimer
    let startTimer
    let index = 0

    const advanceGuide = () => {
      index += 1
      if (index === HOTSPOT_GUIDE_ORDER.length) {
        setGuidingHotspot(null)
        return
      }
      setGuidingHotspot(HOTSPOT_GUIDE_ORDER[index])
      guideTimer = window.setTimeout(advanceGuide, 650)
    }

    const startGuide = () => {
      setGuidingHotspot(HOTSPOT_GUIDE_ORDER[0])
      guideTimer = window.setTimeout(advanceGuide, 650)
    }

    const stopForReducedMotion = event => {
      if (event.matches) {
        window.clearTimeout(startTimer)
        window.clearTimeout(guideTimer)
        setGuidingHotspot(null)
      }
    }

    reducedMotion.addEventListener('change', stopForReducedMotion)
    startTimer = window.setTimeout(startGuide, 3000)

    return () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(guideTimer)
      reducedMotion.removeEventListener('change', stopForReducedMotion)
    }
  }, [])

  const desktopAspectRatio =
    heroImages?.aspectRatio?.desktop ||
    CONFIG.DANTAWOW_HERO_IMAGE_DESKTOP_ASPECT_RATIO ||
    hotspots.aspectRatio.desktop
  const mobileAspectRatio =
    heroImages?.aspectRatio?.mobile ||
    CONFIG.DANTAWOW_HERO_IMAGE_MOBILE_ASPECT_RATIO ||
    hotspots.aspectRatio.mobile
  const desktopImage =
    heroImages?.desktop ||
    CONFIG.DANTAWOW_HERO_IMAGE_DESKTOP ||
    CONFIG.DANTAWOW_HERO_IMAGE ||
    ''
  const mobileImage =
    heroImages?.mobile || CONFIG.DANTAWOW_HERO_IMAGE_MOBILE || desktopImage

  return (
    <section
      className={`dantawow-house-hero${fireOn ? '' : ' is-fire-off'}`}
      aria-labelledby='house-title'
    >
      {desktopImage ? (
        <>
          <ResponsiveImage
            desktopImage={desktopImage}
            mobileImage={mobileImage}
            alt=''
            sizes='100vw'
            className='dantawow-house-backdrop-picture'
          />
          <div
            className='dantawow-house-night-veil dantawow-house-night-veil--backdrop'
            aria-hidden='true'
          />
          <div className='dantawow-house-stage'>
            <div
              className='dantawow-house-artboard'
              style={{
                '--house-aspect-ratio': desktopAspectRatio,
                '--house-mobile-aspect-ratio': mobileAspectRatio
              }}
            >
              <ResponsiveImage
                desktopImage={desktopImage}
                mobileImage={mobileImage}
                alt={hotspots.alt}
                sizes='(max-width: 700px) 100vw, 76vh'
                className='dantawow-house-art-picture'
              />
              <div
                className='dantawow-house-night-veil dantawow-house-night-veil--artboard'
                aria-hidden='true'
              />
              <HouseSnow
                desktopArea={hotspots.hotspots.desktop.windowGlass}
                mobileArea={hotspots.hotspots.mobile.windowGlass}
              />
              <div className='dantawow-house-hotspots dantawow-house-hotspots--desktop'>
                <RoomHotspots
                  layout={hotspots.hotspots.desktop}
                  fireOn={fireOn}
                  onFireToggle={() => setFireOn(current => !current)}
                  guidingHotspot={guidingHotspot}
                />
              </div>
              <div className='dantawow-house-hotspots dantawow-house-hotspots--mobile'>
                <RoomHotspots
                  layout={hotspots.hotspots.mobile}
                  fireOn={fireOn}
                  onFireToggle={() => setFireOn(current => !current)}
                  guidingHotspot={guidingHotspot}
                />
              </div>
              <HeroCopy siteTitle={siteTitle} tagline={tagline} />
            </div>
          </div>
        </>
      ) : (
        <div className='dantawow-house-image-missing' role='status'>
          冬季小屋插画尚未连接到 R2 图床。
          <br />
          配置桌面与移动端 Hero 图片地址后即可显示。
          <HeroCopy siteTitle={siteTitle} tagline={tagline} />
        </div>
      )}
      <a className='dantawow-house-scroll' href='#things-i-love'>
        往下逛 <span aria-hidden='true'>↓</span>
      </a>
    </section>
  )
}
