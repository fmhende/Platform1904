import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import HeroStation from './components/HeroStation'
import RouteNav from './components/RouteNav'
import CarriageSection from './components/CarriageSection'
import FooterTerminus from './components/FooterTerminus'

const CARRIAGES = [
  { key: 'scholarship', number: '01', title: 'Scholarships & Funding', subtitle: 'Fuel for the journey' },
  { key: 'no_experience', number: '02', title: 'No-Experience Roles', subtitle: 'First step onto the platform' },
  { key: 'internship_fulltime', number: '03', title: 'Internships & Full-Time Roles', subtitle: 'Final destination: Corporate America' },
]

const STORAGE_KEY = 'platform1904:saved'

// Scroll-linked track only for a wide screen with a mouse or trackpad.
// Phones and tablets (including iPad) get a native swipe carousel instead.
function useIsTrack() {
  const query = '(min-width: 768px) and (hover: hover) and (pointer: fine)'
  const [desktop, setDesktop] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const h = () => setDesktop(m.matches)
    m.addEventListener('change', h)
    return () => m.removeEventListener('change', h)
  }, [])
  return desktop
}

function DesktopTrack({ trackRef, active, onJump, children }) {
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0vw', '-200vw'])

  return (
    <section ref={trackRef} style={{ height: '400vh' }} aria-label="Opportunity track">
      <div className="h-track sticky top-0 overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-[300vw] will-change-transform">
          {children.map((child, i) => (
            <div
              key={i}
              className="h-full w-screen shrink-0 pt-20"
              inert={i === active ? undefined : ''}
              onFocusCapture={() => i !== active && onJump(i)}
            >
              {child}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function SwipeTrack({ trackRef, swipeRef, children }) {
  return (
    <section ref={trackRef} aria-label="Opportunity track" className="h-track">
      <div
        ref={swipeRef}
        className="swipe flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {children.map((child, i) => (
          <div key={i} className="h-full w-full shrink-0 snap-center snap-always overflow-y-auto">
            <div className="h-14" aria-hidden />
            {child}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const reduced = useReducedMotion()
  const isTrack = useIsTrack()

  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)
  const [active, setActive] = useState(-1)
  const [atEnd, setAtEnd] = useState(false)
  const [saved, setSaved] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      return Array.isArray(raw) ? raw : []
    } catch {
      return []
    }
  })

  const trackRef = useRef(null)
  const heroRef = useRef(null)
  const footerRef = useRef(null)
  const swipeRef = useRef(null)

  /* ---------- data ---------- */
  useEffect(() => {
    const ctrl = new AbortController()
    setStatus('loading')
    fetch(`${import.meta.env.BASE_URL}data.json`, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((json) => {
        if (!Array.isArray(json)) throw new Error('data.json must be an array')
        setData(json.map((d) => ({ ...d, tags: Array.isArray(d.tags) ? d.tags : [] })))
        setStatus('ready')
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setStatus('error')
      })
    return () => ctrl.abort()
  }, [attempt])

  const byCategory = useMemo(() => {
    const map = Object.fromEntries(CARRIAGES.map((c) => [c.key, []]))
    ;(data || []).forEach((d) => map[d.category]?.push(d))
    return map
  }, [data])

  /* ---------- saved ---------- */
  const savedSet = useMemo(() => new Set(saved), [saved])
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    } catch {
      /* storage unavailable: bookmarks last for this visit only */
    }
  }, [saved])
  const toggleSaved = useCallback(
    (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
    [],
  )

  /* ---------- navigation ---------- */
  const behavior = reduced ? 'auto' : 'smooth'

  const jump = useCallback(
    (i) => {
      if (i < 0) return window.scrollTo({ top: 0, behavior })
      if (isTrack && trackRef.current) {
        const r = trackRef.current.getBoundingClientRect()
        const top = r.top + window.scrollY
        const span = r.height - window.innerHeight
        window.scrollTo({ top: top + span * (i / (CARRIAGES.length - 1)), behavior })
      } else {
        const car = swipeRef.current
        trackRef.current?.scrollIntoView({ behavior, block: 'start' })
        car?.scrollTo({ left: i * car.clientWidth, behavior })
      }
    },
    [isTrack, behavior],
  )

  const jumpToTerminus = useCallback(() => {
    footerRef.current?.scrollIntoView({ behavior, block: 'end' })
  }, [behavior])

  // which stop is in view
  useEffect(() => {
    let raf = 0
    const calc = () => {
      raf = 0
      const vh = window.innerHeight
      const y = window.scrollY
      setAtEnd(y + vh >= document.documentElement.scrollHeight - 40)

      if (isTrack && trackRef.current) {
        const r = trackRef.current.getBoundingClientRect()
        const top = r.top + y
        const span = r.height - vh
        if (y < top - vh * 0.5) return setActive(-1)
        const p = Math.min(1, Math.max(0, (y - top) / span))
        setActive(Math.round(p * (CARRIAGES.length - 1)))
      } else {
        const car = swipeRef.current
        if (!trackRef.current || !car) return
        if (trackRef.current.getBoundingClientRect().top > vh * 0.5) return setActive(-1)
        const idx = Math.round(car.scrollLeft / Math.max(1, car.clientWidth))
        setActive(Math.min(CARRIAGES.length - 1, Math.max(0, idx)))
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc)
    }
    calc()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const car = swipeRef.current
    car?.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      car?.removeEventListener('scroll', onScroll)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [isTrack, status])

  // two-finger horizontal swipe on a trackpad moves one carriage
  useEffect(() => {
    const el = trackRef.current
    if (!isTrack || !el) return
    let lockUntil = 0
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 24) return
      e.preventDefault()
      const now = Date.now()
      if (now < lockUntil) return
      lockUntil = now + 700
      jump(Math.min(CARRIAGES.length - 1, Math.max(0, active + (e.deltaX > 0 ? 1 : -1))))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [isTrack, status, active, jump])

  // left / right arrow keys
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const t = e.target
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      e.preventDefault()
      const next = e.key === 'ArrowRight' ? Math.min(active + 1, CARRIAGES.length - 1) : Math.max(active - 1, -1)
      jump(next)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, jump])

  /* ---------- render ---------- */
  const panels = CARRIAGES.map((c) => (
    <CarriageSection
      key={c.key}
      carriage={c}
      items={byCategory[c.key]}
      savedSet={savedSet}
      onToggleSaved={toggleSaved}
      mobile={!isTrack}
    />
  ))

  return (
    <div className="relative min-h-screen">
      <div className="stars" aria-hidden />
      <div className="grain" aria-hidden />

      <RouteNav
        carriages={CARRIAGES}
        active={active}
        atEnd={atEnd}
        onJump={jump}
        onTerminus={jumpToTerminus}
      />

      <main className="relative z-10">
        <HeroStation heroRef={heroRef} count={data?.length} onBoard={() => jump(0)} />

        {status === 'loading' && (
          <section className="flex min-h-[60vh] items-center justify-center px-6" aria-live="polite">
            <p className="font-display text-xl italic text-mist">Checking the timetable…</p>
          </section>
        )}

        {status === 'error' && (
          <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center" role="alert">
            <p className="font-display text-2xl text-cream">The timetable didn't load</p>
            <p className="max-w-sm text-sm text-mist">
              We couldn't read data.json. Check that the file exists in the public folder and is valid JSON, then try again.
            </p>
            <button
              type="button"
              onClick={() => setAttempt((n) => n + 1)}
              className="inline-flex items-center gap-2 rounded-lg border border-brass/50 px-4 py-2 text-sm font-semibold text-brass-light transition-colors hover:bg-brass hover:text-night-950"
            >
              <RotateCcw size={14} aria-hidden /> Try again
            </button>
          </section>
        )}

        {status === 'ready' &&
          (isTrack ? (
            <DesktopTrack trackRef={trackRef} active={active} onJump={jump}>
              {panels}
            </DesktopTrack>
          ) : (
            <SwipeTrack trackRef={trackRef} swipeRef={swipeRef}>
              {panels}
            </SwipeTrack>
          ))}

        <FooterTerminus footerRef={footerRef} onBack={() => jump(-1)} />
      </main>
    </div>
  )
}
