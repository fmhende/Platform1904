import { ArrowUp, Mail } from 'lucide-react'

// Replace with the inbox where students should send tips.
const SUBMIT_EMAIL = 'platform1904@example.com'

export default function FooterTerminus({ onBack, footerRef }) {
  const subject = encodeURIComponent('Platform 1904: new opportunity')
  const body = encodeURIComponent('Title:\nOrganization:\nCategory (scholarship / no experience / internship or full-time):\nDeadline:\nLocation:\nLink:\n')

  return (
    <footer ref={footerRef} className="relative z-10 border-t border-brass/30 px-6 py-20 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-50"
        style={{ background: 'radial-gradient(ellipse at top, rgba(212,175,55,.18), transparent 70%)' }}
      />
      <p className="relative text-sm text-mist">End of the line</p>
      <h2 className="relative mt-2 font-display text-4xl font-bold text-cream md:text-6xl">Corporate America</h2>
      <p className="relative mx-auto mt-4 max-w-md text-sm text-mist">
        Know a scholarship, role or program that belongs on this route? Send it in.
      </p>

      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={`mailto:${SUBMIT_EMAIL}?subject=${subject}&body=${body}`}
          className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-night-950 transition-colors hover:bg-brass-light"
        >
          <Mail size={16} aria-hidden /> Submit an Opportunity
        </a>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-brass hover:text-brass-light"
        >
          <ArrowUp size={16} aria-hidden /> Back to Platform 1904
        </button>
      </div>

      <p className="relative mt-14 text-xs text-mist">Built by Farai Mhende at Bethune-Cookman University</p>
    </footer>
  )
}
