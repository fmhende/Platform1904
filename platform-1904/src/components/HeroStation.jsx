import { motion, useReducedMotion } from 'framer-motion'
import { TrainFront } from 'lucide-react'

function Wheel({ cx, cy, r }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g className="spin">
        <circle r={r} fill="#0A0E18" stroke="#D4AF37" strokeOpacity=".8" />
        <line x1={-(r - 3)} x2={r - 3} stroke="#D4AF37" strokeOpacity=".6" />
        <line y1={-(r - 3)} y2={r - 3} stroke="#D4AF37" strokeOpacity=".6" />
      </g>
    </g>
  )
}

function Train({ reduced }) {
  return (
    <svg
      viewBox="0 0 560 120"
      className="w-[min(94vw,820px)] overflow-visible"
      role="img"
      aria-label="A steam express train running on a brass rail at night"
    >
      <defs>
        <linearGradient id="rail" gradientUnits="userSpaceOnUse" x1="-1500" y1="0" x2="2100" y2="0">
          <stop offset="0" stopColor="#D4AF37" stopOpacity="0" />
          <stop offset=".35" stopColor="#E5C158" stopOpacity=".95" />
          <stop offset=".65" stopColor="#E5C158" stopOpacity=".95" />
          <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beam" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#E5C158" stopOpacity=".35" />
          <stop offset="1" stopColor="#E5C158" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* rail + ties */}
      <line x1="-1500" x2="2100" y1="106" y2="106" stroke="url(#rail)" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 0 5px rgba(229,193,88,.8))' }} />
      <line x1="-1500" x2="2100" y1="113" y2="113" stroke="#D4AF37" strokeOpacity=".35" strokeWidth="3" className="sleepers" />

      <motion.g
        initial={reduced ? false : { x: -760 }}
        animate={{ x: 0 }}
        transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* headlight beam */}
        <path d="M498 52 L1000 8 L1000 104 L498 60Z" fill="url(#beam)" />

        {/* coaches */}
        {[0, 1, 2].map((k) => {
          const x = 14 + k * 104
          return (
            <g key={k}>
              <rect x={x} y="38" width="98" height="52" rx="6" fill="#0A0E18" stroke="#D4AF37" strokeOpacity=".5" />
              <rect x={x} y="70" width="98" height="4" fill="#5C1124" />
              <g style={{ filter: 'drop-shadow(0 0 4px rgba(229,193,88,.7))' }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <rect key={i} x={x + 8 + i * 17} y="48" width="11" height="14" rx="2" fill="#E5C158" opacity=".85" />
                ))}
              </g>
              <line x1={x + 98} x2={x + 104} y1="80" y2="80" stroke="#D4AF37" strokeOpacity=".6" />
              <circle cx={x + 18} cy="97" r="7" fill="#0A0E18" stroke="#D4AF37" strokeOpacity=".7" />
              <circle cx={x + 80} cy="97" r="7" fill="#0A0E18" stroke="#D4AF37" strokeOpacity=".7" />
            </g>
          )
        })}

        {/* locomotive */}
        <g fill="#0A0E18" stroke="#D4AF37" strokeOpacity=".6" strokeWidth="1">
          <rect x="370" y="46" width="124" height="38" rx="18" />
          <rect x="330" y="34" width="46" height="56" rx="3" />
          <rect x="326" y="27" width="54" height="8" rx="2" />
          <path d="M468 46V32l-6-8h22l-6 8v14z" />
          <rect x="418" y="38" width="20" height="10" rx="6" />
          <path d="M494 84l20 16h-20z" />
          <rect x="366" y="84" width="130" height="4" />
        </g>
        <rect x="338" y="42" width="14" height="14" rx="2" fill="#E5C158" opacity=".9" style={{ filter: 'drop-shadow(0 0 4px rgba(229,193,88,.8))' }} />
        <circle cx="496" cy="56" r="16" fill="#E5C158" opacity=".25" />
        <circle cx="496" cy="56" r="4" fill="#F4F1EA" />
        <Wheel cx={410} cy={88} r={16} />
        <Wheel cx={450} cy={88} r={16} />
        <Wheel cx={486} cy={96} r={8} />
        <Wheel cx={350} cy={96} r={8} />

        {/* steam */}
        {[0, 1.5, 3].map((d) => (
          <circle key={d} cx="473" cy="20" r="6" fill="#94A3B8" className="smoke" style={{ animationDelay: `${d}s` }} />
        ))}
      </motion.g>
    </svg>
  )
}

export default function HeroStation({ count, onBoard, heroRef }) {
  const reduced = useReducedMotion()
  const rise = (delay) =>
    reduced
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: 'easeOut' } }

  return (
    <section
      ref={heroRef}
      aria-label="Platform 1904 departure hall"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-48 pt-28 text-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(92,17,36,.55), transparent 65%)' }}
      />

      <motion.h1
        {...rise(0.1)}
        className="relative font-display text-[clamp(2.75rem,11vw,8rem)] font-extrabold leading-none tracking-[0.04em] text-cream"
      >
        PLATFORM 1904
      </motion.h1>

      <motion.p
        {...rise(0.3)}
        className="relative mt-6 max-w-xl font-display text-lg italic text-mist md:text-2xl"
      >
        The Express Route from B-CU to Corporate America
      </motion.p>

      <motion.div {...rise(0.5)} className="relative mt-10 flex flex-col items-center gap-5">
        <button
          type="button"
          onClick={onBoard}
          className="inline-flex items-center gap-2.5 rounded-full bg-brass px-8 py-3.5 text-sm font-bold text-night-950 shadow-[0_0_32px_rgba(212,175,55,.25)] transition-colors hover:bg-brass-light"
        >
          <TrainFront size={18} aria-hidden /> Board the Express
        </button>
        <p className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-mist backdrop-blur-md">
          <span className="font-bold text-brass-light">{count ?? '–'}</span> live opportunities aboard
        </p>
      </motion.div>

      <div className="absolute inset-x-0 bottom-10 flex justify-center">
        <Train reduced={reduced} />
      </div>
    </section>
  )
}
