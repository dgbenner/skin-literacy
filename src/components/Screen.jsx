import { getSources } from '../lib/sources.js'

export default function Screen({ eyebrow, title, lede, children, furtherReading = [] }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-10 md:pt-16">
      <header className="mb-8">
        {eyebrow && (
          <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-ink/40">
            {eyebrow}
          </div>
        )}
        <h1 className="font-serif text-3xl leading-tight text-ink md:text-4xl">{title}</h1>
        {lede && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">{lede}</p>}
      </header>

      {children}

      {furtherReading.length > 0 && <FurtherReading ids={furtherReading} />}
    </article>
  )
}

function FurtherReading({ ids }) {
  const sources = getSources(ids)
  if (!sources.length) return null
  return (
    <section className="mt-12 border-t border-ink/10 pt-6">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/40">
        Further reading — written for patients
      </h2>
      <ul className="space-y-2">
        {sources.map((s) => (
          <li key={s.id}>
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
            {s.org && <span className="text-ink/45"> — {s.org}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
