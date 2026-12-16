import { useCallback, useEffect, useRef, useState } from 'react'
import type { PortfolioRoute } from '../data/routes'
import { overview } from '../data/overview'
import { projectContent } from '../data/content'

const SLIDE_MS = 6000

function assetHref(route: PortfolioRoute, source: string) {
  const depth = route.path.split('/').filter(Boolean).length
  return `${'../'.repeat(depth) || './'}${source.replace(/^\//, '')}`
}

type Project = (typeof overview.archive)[number]

function slugOf(href: string) {
  return href.split('/').filter(Boolean).pop() ?? ''
}

function CardMedia({ project, route }: { project: Project; route: PortfolioRoute }) {
  return project.image ? (
    <img src={assetHref(route, project.image)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
  ) : (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center font-mono text-sm text-sub text-center p-4">{project.fallback}</div>
  )
}

function RecapOverlay({ projects, route, onClose }: { projects: Project[]; route: PortfolioRoute; onClose: () => void }) {
  const total = projects.length
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [playing, setPlaying] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [hovered, setHovered] = useState(false)
  const touchX = useRef<number | null>(null)
  const indexRef = useRef(0)
  const elapsedRef = useRef(0)
  const rootRef = useRef<HTMLDivElement>(null)

  const effectivePlaying = playing && !hovered

  const goAuto = useCallback((delta: number) => {
    setIndex((prev) => (prev + delta + total) % total)
  }, [total])

  // Any explicit navigation hands control to the visitor and halts auto-play (avoids the slide changing under a click).
  const go = useCallback((delta: number) => { setPlaying(false); goAuto(delta) }, [goAuto])
  const jumpTo = useCallback((i: number) => { setPlaying(false); setIndex(i) }, [])

  // Lock page scroll and focus the player while the recap is open.
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    rootRef.current?.focus()
    return () => { document.body.style.overflow = previous }
  }, [])

  // Reset the slide timer whenever the active project changes.
  // oxlint-disable-next-line react/set-state-in-effect
  useEffect(() => { indexRef.current = index; elapsedRef.current = 0; setProgress(0) }, [index])

  // Auto-advance loop; stops on the last slide.
  useEffect(() => {
    if (!effectivePlaying) return
    let last = Date.now()
    const id = setInterval(() => {
      const now = Date.now()
      elapsedRef.current += now - last
      last = now
      setProgress(Math.min(100, (elapsedRef.current / SLIDE_MS) * 100))
      if (elapsedRef.current >= SLIDE_MS) {
        if (indexRef.current + 1 >= total) setPlaying(false)
        else setIndex(indexRef.current + 1)
      }
    }, 50)
    return () => clearInterval(id)
  }, [effectivePlaying, total])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft') go(-1)
      else if (event.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  const atEnd = index + 1 >= total
  const togglePlay = () => {
    if (!playing && atEnd) { setIndex(0); setPlaying(true) }
    else setPlaying((p) => !p)
  }

  const project = projects[index]
  const caption = projectContent[slugOf(project.href)]?.summary ?? ''

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="프로젝트 리캡"
      className="fixed inset-0 z-[200] bg-coal text-paper flex flex-col outline-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <p className="sr-only" aria-live="polite">{index + 1} / {total}, {project.heading}</p>

      {/* Top: story progress + controls */}
      <div className="flex items-center gap-4 px-6 pt-5 max-[600px]:px-4">
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {projects.map((item, i) => (
            <button key={item.index} type="button" onClick={() => jumpTo(i)} tabIndex={-1} className="relative h-[3px] flex-1 rounded-full bg-paper/25 overflow-hidden">
              <span className="absolute inset-y-0 left-0 bg-paper" style={{ width: `${i < index ? 100 : i === index ? progress : 0}%` }} />
            </button>
          ))}
        </div>
        <button type="button" onClick={togglePlay} aria-label={playing ? '일시정지' : atEnd ? '다시 재생' : '재생'} className="shrink-0 w-8 h-8 grid place-items-center rounded-[4px] border border-paper/30 text-paper transition hover:border-paper">
          {playing
            ? <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            : <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>}
        </button>
        <button type="button" onClick={onClose} className="shrink-0 inline-flex items-center gap-2 rounded-full border border-paper/40 bg-coal/55 backdrop-blur-sm px-4 py-2 font-bold text-[13px] text-paper transition hover:bg-paper hover:text-coal hover:border-paper" title="전체 목록 보기 (ESC)">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><rect x="13" y="13" width="8" height="8" rx="1" /></svg>
          전체보기
        </button>
      </div>

      {/* Stage: full-bleed slide */}
      <div
        className="relative flex-1 overflow-hidden"
        onTouchStart={(event) => { setPlaying(false); touchX.current = event.touches[0].clientX }}
        onTouchEnd={(event) => {
          if (touchX.current === null) return
          const dx = event.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 44) goAuto(dx < 0 ? 1 : -1)
          touchX.current = null
        }}
      >
        <div key={index} className="deckin absolute inset-0">
          {project.image
            ? <img src={assetHref(route, project.image)} alt="" className="absolute inset-0 w-full h-full object-cover object-top opacity-80" />
            : <div aria-hidden="true" className="absolute inset-0 grid place-items-center font-disp font-extrabold text-paper/15 text-[clamp(40px,12vw,140px)] tracking-[-.03em]">{project.fallback}</div>}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-coal via-coal/75 to-coal/25" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="max-w-[1100px] mx-auto w-full px-10 pb-12 max-[600px]:px-5 max-[600px]:pb-8" role="group" aria-roledescription="슬라이드" aria-label={`${index + 1} / ${total}: ${project.heading}`}>
              <div className="font-mono text-[12px] tracking-[0.12em] text-paper/70">
                <span className="text-accent">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
                <span className="text-paper/40">  ·  </span>
                {project.facts.map((fact) => fact.value).join('  ·  ')}
              </div>
              <h2 className="font-disp font-extrabold text-[clamp(32px,6.4vw,76px)] leading-[1.04] tracking-[-.03em] mt-3 break-keep max-w-[16ch]">{project.heading}</h2>
              {caption && <p className="mt-4 max-w-[62ch] text-[clamp(14px,1.8vw,17px)] leading-[1.7] text-paper/75">{caption}</p>}
              <div className="flex flex-wrap items-center gap-2 mt-5">
                {project.tags.map((tag) => <span key={tag} className="font-mono text-[11px] text-paper/80 border border-paper/25 rounded-[4px] px-2 py-0.5">{tag}</span>)}
              </div>
              <a href={project.href} aria-label={project.linkLabel} className="group inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-[4px] bg-paper text-coal font-bold text-sm transition hover:bg-accent hover:text-paper">
                자세히 보기 <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </div>

          {/* Edge navigation */}
          <button type="button" onClick={() => go(-1)} aria-label="이전 프로젝트" className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 max-[600px]:w-10 max-[600px]:h-10 grid place-items-center rounded-full border border-paper/35 bg-coal/55 backdrop-blur-sm text-paper text-xl transition hover:bg-paper hover:text-coal hover:border-paper">←</button>
          <button type="button" onClick={() => go(1)} aria-label="다음 프로젝트" className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 max-[600px]:w-10 max-[600px]:h-10 grid place-items-center rounded-full border border-paper/35 bg-coal/55 backdrop-blur-sm text-paper text-xl transition hover:bg-paper hover:text-coal hover:border-paper">→</button>
        </div>
      </div>
    </div>
  )
}

function ProjectList({ projects, route, onReplay, mounted }: { projects: Project[]; route: PortfolioRoute; onReplay: () => void; mounted: boolean }) {
  return (
    <>
      {mounted && (
        <div className="flex justify-end mb-5">
          <button type="button" onClick={onReplay} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] border border-hair font-bold text-[13px] text-coal transition hover:border-coal hover:text-accent">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5l12 7-12 7z" /></svg>
            리캡 다시보기
          </button>
        </div>
      )}
      <section id="archive" aria-label="전체 프로젝트" className="grid grid-cols-2 gap-0 border-l border-t border-hair rounded-[6px] overflow-hidden bg-panel max-[720px]:grid-cols-1">
        {projects.map((project) => (
          <a key={project.index} href={project.href} aria-label={project.linkLabel} className="group grid grid-cols-[minmax(120px,40%)_1fr] min-h-[168px] border-r border-b border-hair transition hover:bg-faint max-[520px]:grid-cols-1">
            <div className="relative bg-faint overflow-hidden border-r border-hair max-[520px]:border-r-0 max-[520px]:border-b max-[520px]:min-h-[150px]">
              <CardMedia project={project} route={route} />
              <span className="absolute top-2.5 left-2.5 font-mono text-[11px] px-1.5 py-0.5 rounded-[4px] bg-panel/90 text-coal">{project.index}</span>
            </div>
            <div className="flex flex-col items-start gap-2 p-5 min-w-0">
              <span className="font-mono text-[11px] text-sub tracking-[0.03em]">{project.facts.map((fact) => `${fact.label} ${fact.value}`).join(' · ')}</span>
              <h2 className="font-disp font-bold text-[18px] leading-[1.3] tracking-[-.02em] break-keep transition group-hover:text-accent">{project.heading}</h2>
              <div className="flex flex-wrap gap-1.5">{project.tags.map((tag) => <span key={tag} className="font-mono text-[10px] text-sub border border-hair rounded-[4px] px-1.5 py-0.5">{tag}</span>)}</div>
              <span aria-hidden="true" className="mt-auto self-end text-sub transition group-hover:translate-x-1 group-hover:text-accent">→</span>
            </div>
          </a>
        ))}
      </section>
    </>
  )
}

export function ArchivePage({ route }: { route: PortfolioRoute }) {
  const projects = overview.archive
  const [mounted, setMounted] = useState(false)
  // Don't re-trap the visitor in the full-screen recap once they've left it this session.
  const [recapOpen, setRecapOpen] = useState(() => {
    if (typeof window === 'undefined') return true
    try { return window.sessionStorage.getItem('recap-dismissed') !== '1' } catch { return true }
  })
  // Intentional: launch the full-screen recap only after hydration; SSR/no-JS shows the scannable list.
  // oxlint-disable-next-line react/set-state-in-effect
  useEffect(() => { setMounted(true) }, [])

  const closeRecap = () => {
    setRecapOpen(false)
    try { window.sessionStorage.setItem('recap-dismissed', '1') } catch { /* ignore */ }
  }

  const overlayOpen = mounted && recapOpen

  return (
    <main id="main" className="max-w-[1040px] mx-auto px-7 max-[600px]:px-[18px]">
      <div inert={overlayOpen} aria-hidden={overlayOpen || undefined}>
        <a href="../" className="inline-flex items-center gap-1.5 mt-7 font-mono text-[12px] text-sub transition hover:text-accent"><span aria-hidden="true">←</span> HOME</a>
        <header className="pt-8 pb-10 border-b border-hair">
          <div className="font-mono text-[11px] tracking-[0.14em] text-sub uppercase">Projects · 2021—2026</div>
          <h1 className="font-disp font-extrabold text-[clamp(38px,6vw,68px)] leading-[1.05] tracking-[-.03em] mt-4">프로젝트</h1>
          <p className="mt-3 text-sub text-sm">이강욱이 참여한 프론트엔드 프로젝트 {projects.length}개입니다.</p>
        </header>
        <div className="py-10">
          <ProjectList projects={projects} route={route} mounted={mounted} onReplay={() => setRecapOpen(true)} />
        </div>
      </div>

      {overlayOpen && <RecapOverlay projects={projects} route={route} onClose={closeRecap} />}
    </main>
  )
}
