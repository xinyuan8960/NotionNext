import { uuidToId } from 'notion-utils'
import { useEffect, useRef, useState } from 'react'

// 标题越过视口顶部这一距离，即视为进入该章节
const ACTIVE_OFFSET = 120

const useReadingState = () => {
  const [state, setState] = useState({ activeId: null, percent: 0 })

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const article = document.getElementById('article-wrapper')
      if (!article) return

      const { top, bottom, height } = article.getBoundingClientRect()
      const distance = height - window.innerHeight
      const ratio =
        distance > 0 ? -top / distance : bottom <= window.innerHeight ? 1 : 0
      const percent = Math.round(Math.min(1, Math.max(0, ratio)) * 100)

      let activeId = null
      for (const heading of article.querySelectorAll('.notion-h[data-id]')) {
        if (activeId && heading.getBoundingClientRect().top > ACTIVE_OFFSET) {
          break
        }
        activeId = heading.getAttribute('data-id')
      }

      setState(current =>
        current.activeId === activeId && current.percent === percent
          ? current
          : { activeId, percent }
      )
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return state
}

const TocList = ({ toc, activeId, onNavigate }) => {
  const listRef = useRef(null)

  // 目录过长时，让当前章节保持在目录框的可见范围内
  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector('[aria-current]')
    if (!active || list.scrollHeight <= list.clientHeight) return
    list.scrollTo({
      top: active.offsetTop - list.clientHeight / 2,
      behavior: 'smooth'
    })
  }, [activeId])

  return (
    <nav aria-label='文章目录' className='dantawow-toc-list' ref={listRef}>
      {toc.map(item => {
        const id = uuidToId(item.id)
        return (
          <a
            href={`#${id}`}
            key={id}
            title={item.text}
            aria-current={activeId === id ? 'location' : undefined}
            onClick={onNavigate}
            style={{ paddingLeft: `${14 + (item.indentLevel || 0) * 14}px` }}
          >
            {item.text}
          </a>
        )
      })}
    </nav>
  )
}

export default function ArticleToc({ toc }) {
  const { activeId, percent } = useReadingState()
  const detailsRef = useRef(null)
  const closeDetails = () => detailsRef.current?.removeAttribute('open')

  return (
    <>
      <details className='dantawow-toc-mobile' ref={detailsRef}>
        <summary>目录</summary>
        <TocList toc={toc} activeId={activeId} onNavigate={closeDetails} />
      </details>
      <aside className='dantawow-toc'>
        <p className='dantawow-toc-title'>
          目录 <span>{percent}%</span>
        </p>
        <div
          className='dantawow-toc-progress'
          role='progressbar'
          aria-label='阅读进度'
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <TocList toc={toc} activeId={activeId} />
      </aside>
    </>
  )
}
