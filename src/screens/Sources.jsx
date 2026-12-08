import Screen from '../components/Screen.jsx'
import EvidenceTag from '../components/EvidenceTag.jsx'
import { SOURCES, EVIDENCE, EVIDENCE_ORDER } from '../lib/sources.js'

export default function Sources() {
  const groups = EVIDENCE_ORDER.map((level) => ({
    level,
    items: SOURCES.filter((s) => s.evidence === level),
  })).filter((g) => g.items.length)

  const unverified = SOURCES.filter((s) => !s.verified)

  return (
    <Screen
      eyebrow="Everything, in the open"
      title="Sources"
      lede="Every claim in the tool is pinned to a source here. “Verified” means the link and the claim attached to it were checked on 2026-12-08. Anything quoted on screen should still be read in full before a public launch."
    >
      {unverified.length > 0 && (
        <div className="mb-6 rounded-xl border border-anecdotal/30 bg-anecdotal/[0.06] px-5 py-4 text-sm text-ink/75">
          <span className="font-semibold text-anecdotal">Needs attention — {unverified.length}:</span>{' '}
          {unverified.map((s) => s.id).join(', ')}. These are not yet verified (for example the
          conference talk still needs its event, year and speaker).
        </div>
      )}

      <div className="space-y-10">
        {groups.map((g) => (
          <section key={g.level}>
            <div className="mb-1 flex items-center gap-3">
              <EvidenceTag level={g.level} />
              <h2 className="font-serif text-lg text-ink/70">{EVIDENCE[g.level].label}</h2>
            </div>
            <p className="mb-4 text-sm text-ink/50">{EVIDENCE[g.level].blurb}</p>
            <ul className="space-y-3">
              {g.items.map((s) => (
                <li
                  key={s.id}
                  className="rounded-xl border border-ink/10 bg-white/60 px-4 py-3"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-ink/85 underline decoration-ink/25 underline-offset-2 hover:decoration-ink/60"
                      >
                        {s.title}
                      </a>
                    ) : (
                      <span className="font-medium italic text-ink/55">{s.title}</span>
                    )}
                    {s.verified ? (
                      <span className="text-xs font-medium text-clinical">✓ verified</span>
                    ) : (
                      <span className="text-xs font-medium text-anecdotal">unverified</span>
                    )}
                  </div>
                  {s.org && (
                    <div className="mt-0.5 text-sm text-ink/45">
                      {s.org}
                      {s.year ? `, ${s.year}` : ''}
                    </div>
                  )}
                  {s.supports && (
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{s.supports}</p>
                  )}
                  {s.note && (
                    <p className="mt-1 text-xs leading-relaxed text-ink/45">Note: {s.note}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Screen>
  )
}
