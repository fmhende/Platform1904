import { Bookmark, BookmarkCheck, Clock, MapPin, Banknote } from 'lucide-react'

export default function OpportunityCard({ item, saved, onToggle }) {
  const rolling = /rolling/i.test(item.deadline)

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-colors duration-200 hover:border-brass/60">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-mist">{item.organization}</p>
          {item.featured && (
            <span className="mt-2 inline-block rounded-full border border-brass-light/30 bg-maroon px-2.5 py-0.5 text-xs font-semibold text-cream">
              Featured
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => onToggle(item.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
          className={`-mr-1 -mt-1 shrink-0 rounded-lg p-2 transition-colors ${
            saved ? 'text-brass-light' : 'text-mist hover:text-cream'
          }`}
        >
          {saved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
        </button>
      </div>

      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-cream">{item.title}</h3>

      {item.description && (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mist">{item.description}</p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-mist">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium ${
            rolling
              ? 'border-brass/40 bg-brass/10 text-brass-light'
              : 'border-white/15 text-cream'
          }`}
        >
          <Clock size={13} aria-hidden /> {item.deadline}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={13} aria-hidden /> {item.location}
        </span>
        {item.compensation && (
          <span className="inline-flex items-center gap-1.5">
            <Banknote size={13} aria-hidden /> {item.compensation}
          </span>
        )}
      </div>

      {item.tags?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <li key={t} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-xs text-mist">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-5">
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Apply to ${item.title} at ${item.organization} (opens in a new tab)`}
          className="inline-flex items-center justify-center rounded-lg border border-brass/50 px-4 py-2 text-sm font-semibold text-brass-light transition-colors hover:bg-brass hover:text-night-950"
        >
          Apply →
        </a>
      </div>
    </article>
  )
}
