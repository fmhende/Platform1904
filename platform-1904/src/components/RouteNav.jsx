import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Route Progress Rail:  [1904 Station] ── ● ── ○ ── ○ ── [Corporate America]
 * `active` is -1 on the platform, 0..2 on a carriage. `atEnd` lights the terminus.
 */
export default function RouteNav({ carriages, active, atEnd, onJump, onTerminus }) {
  const reduced = useReducedMotion()
  const position = atEnd ? carriages.length + 1 : active + 1

  const nodes = [
    { key: 'station', long: '1904 Station', short: '1904', onClick: () => onJump(-1), current: active === -1 && !atEnd },
    ...carriages.map((c, i) => ({
      key: c.key,
      long: `Carriage ${c.number}`,
      short: c.number,
      title: c.title,
      onClick: () => onJump(i),
      current: active === i && !atEnd,
    })),
    { key: 'terminus', long: 'Corporate America', short: 'Corp.', onClick: onTerminus, current: atEnd },
  ]

  return (
    <nav
      aria-label="Route progress"
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night-950/75 backdrop-blur-md"
    >
      <ol className="mx-auto flex h-14 max-w-5xl items-center px-4">
        {nodes.map((n, k) => {
          const reached = k <= position
          return (
            <Fragment key={n.key}>
              <li className="shrink-0">
                <button
                  type="button"
                  onClick={n.onClick}
                  aria-current={n.current ? 'step' : undefined}
                  title={n.title || n.long}
                  className="flex items-center gap-2 rounded-md px-1 py-2 text-xs font-semibold transition-colors"
                >
                  <span
                    aria-hidden
                    className={`block h-3 w-3 rounded-full border-2 transition-colors ${
                      reached ? 'border-brass-light bg-brass-light' : 'border-white/30 bg-transparent'
                    } ${n.current ? 'ring-4 ring-brass/25' : ''}`}
                  />
                  <span className={reached ? 'text-cream' : 'text-mist'}>
                    <span className="hidden md:inline">{n.long}</span>
                    <span className="md:hidden">{n.short}</span>
                  </span>
                </button>
              </li>
              {k < nodes.length - 1 && (
                <li role="presentation" aria-hidden className="relative mx-2 h-px flex-1 bg-white/15">
                  <motion.span
                    className="absolute inset-0 origin-left bg-brass"
                    initial={false}
                    animate={{ scaleX: k + 1 <= position ? 1 : 0 }}
                    transition={{ duration: reduced ? 0 : 0.5, ease: 'easeOut' }}
                  />
                </li>
              )}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
