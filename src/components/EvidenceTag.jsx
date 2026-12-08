import { EVIDENCE } from '../lib/sources.js'

// Visual treatment per evidence level. "observed" is deliberately NOT styled like
// "anecdotal": observed is a record of care received, anecdotal is a remedy claim.
const STYLES = {
  clinical: 'bg-clinical/10 text-clinical ring-1 ring-clinical/25',
  research: 'bg-research/10 text-research ring-1 ring-research/25',
  anecdotal: 'bg-anecdotal/10 text-anecdotal ring-1 ring-anecdotal/30',
  // filled, not outlined — testimony reads as a stamp, not a hedge
  observed: 'bg-observed text-white ring-1 ring-observed',
  opinion: 'bg-opinion/10 text-opinion ring-1 ring-opinion/25 border border-dashed border-opinion/40',
}

export default function EvidenceTag({ level, className = '' }) {
  const meta = EVIDENCE[level]
  if (!meta) return null
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide ${STYLES[level]} ${className}`}
      title={meta.blurb}
    >
      {level === 'observed' && <Dot />}
      {meta.label}
    </span>
  )
}

function Dot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-white/90" aria-hidden="true" />
}
