import { useMemo, useState } from 'react'
import { RotateCcw, Search, X } from 'lucide-react'
import OpportunityCard from './OpportunityCard'

const FILTERS = ['All', 'HBCU', 'Remote', 'Finance', 'Freshman Friendly', 'Saved']

function matchesTag(item, tag, savedSet) {
  if (tag === 'All') return true
  if (tag === 'Saved') return savedSet.has(item.id)
  if (tag === 'Remote') {
    return /remote|online/i.test(item.location) || item.tags.some((t) => /remote/i.test(t))
  }
  return item.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
}

export default function CarriageSection({ carriage, items, savedSet, onToggleSaved, mobile }) {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((it) => {
      if (!matchesTag(it, tag, savedSet)) return false
      if (!q) return true
      return [it.title, it.organization, it.location, it.description || '', ...it.tags]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [items, query, tag, savedSet])

  const savedCount = useMemo(() => items.filter((i) => savedSet.has(i.id)).length, [items, savedSet])
  const isFiltered = query.trim() !== '' || tag !== 'All'
  const reset = () => {
    setQuery('')
    setTag('All')
  }

  return (
    <div className={`mx-auto flex w-full max-w-6xl flex-col px-5 md:px-10 ${mobile ? 'min-h-full' : 'h-full'}`}>
      <header
        className={
          mobile
            ? 'sticky top-14 z-20 -mx-5 border-b border-white/10 bg-night-950/85 px-5 py-3 backdrop-blur-md'
            : 'pb-5'
        }
      >
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="rounded border border-brass/50 px-2 py-0.5 text-xs font-semibold text-brass-light">
            Carriage {carriage.number}
          </span>
          <h2 className="font-display text-2xl font-bold text-cream md:text-4xl">{carriage.title}</h2>
        </div>
        <p className="mt-1.5 font-display text-base italic text-mist md:text-lg">
          {carriage.subtitle}
        </p>
      </header>

      <div className="flex flex-col gap-3 pb-4 pt-4 md:pt-0">
        <div className="relative max-w-md">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mist" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${carriage.title.toLowerCase()}`}
            aria-label={`Search ${carriage.title}`}
            className="w-full rounded-lg border border-white/10 bg-white/[0.04] py-2.5 pl-9 pr-9 text-sm text-cream placeholder:text-mist/70 focus:border-brass focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-mist hover:text-cream"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const on = tag === f
            return (
              <button
                key={f}
                type="button"
                onClick={() => setTag(f)}
                aria-pressed={on}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  on
                    ? 'border-brass bg-brass text-night-950'
                    : 'border-white/15 text-mist hover:border-brass/50 hover:text-cream'
                }`}
              >
                {f}
                {f === 'Saved' && savedCount > 0 ? ` (${savedCount})` : ''}
              </button>
            )
          })}
        </div>

        <p className="text-xs text-mist" aria-live="polite">
          Showing {filtered.length} of {items.length} on this track
        </p>
      </div>

      <div
        className={
          mobile
            ? 'pb-16'
            : 'thin-scroll fade-bottom min-h-0 flex-1 overflow-y-auto pb-10 pr-2'
        }
      >
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-white/15 px-6 py-16 text-center">
            <p className="font-display text-xl text-cream">No opportunities on this track match your filter</p>
            <p className="max-w-sm text-sm text-mist">
              {tag === 'Saved' && !query
                ? 'Tap the bookmark on any card to keep it here.'
                : 'Try a different search term or clear the tag filter.'}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-lg border border-brass/50 px-4 py-2 text-sm font-semibold text-brass-light transition-colors hover:bg-brass hover:text-night-950"
              >
                <RotateCcw size={14} aria-hidden /> Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((it) => (
              <OpportunityCard
                key={it.id}
                item={it}
                saved={savedSet.has(it.id)}
                onToggle={onToggleSaved}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
