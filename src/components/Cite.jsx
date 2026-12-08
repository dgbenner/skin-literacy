import { getSources } from '../lib/sources.js'
import EvidenceTag from './EvidenceTag.jsx'

// Inline citation block. Pass a list of source ids; renders a compact, linked
// list with each source's evidence level. Every on-screen claim should carry one.
export default function Cite({ ids = [], label = 'Sources' }) {
  const sources = getSources(ids)
  if (!sources.length) return null
  return (
    <div className="mt-4 rounded-lg border border-ink/10 bg-white/60 px-4 py-3 text-sm">
      <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink/45">
        {label}
      </div>
      <ul className="space-y-1.5">
        {sources.map((s) => (
          <li key={s.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <EvidenceTag level={s.evidence} />
            {s.url ? (
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-ink/80 underline decoration-ink/25 underline-offset-2 hover:decoration-ink/60"
              >
                {s.title}
              </a>
            ) : (
              <span className="text-ink/60 italic">{s.title}</span>
            )}
            {s.org && <span className="text-ink/45">— {s.org}{s.year ? `, ${s.year}` : ''}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
