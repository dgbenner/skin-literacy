import { useState } from 'react'
import Screen from '../components/Screen.jsx'
import Cite from '../components/Cite.jsx'

// Canonical order: draw water in, soften, then seal — applied right after bathing.
const LAYERS = [
  {
    key: 'humectant',
    name: 'Humectant',
    sub: 'e.g. glycerin',
    role: 'Pulls water into the outer skin.',
    order: 1,
  },
  {
    key: 'emollient',
    name: 'Emollient',
    sub: 'e.g. ceramide cream',
    role: 'Softens and smooths; helps repair the barrier.',
    order: 2,
  },
  {
    key: 'occlusive',
    name: 'Occlusive',
    sub: 'e.g. petrolatum',
    role: 'Seals the lot in so the water cannot evaporate.',
    order: 3,
  },
]

export default function MoisturizationBuilder() {
  const [on, setOn] = useState({ humectant: true, emollient: true, occlusive: true })
  const active = LAYERS.filter((l) => on[l.key]).sort((a, b) => a.order - b.order)

  return (
    <Screen
      eyebrow="Build the base layer"
      title="Moisturization builder"
      lede="Moisturising is not one product — it is an order. Draw water in, soften, then seal, applied right after bathing while the skin is still damp. Toggle the layers to see the routine."
      furtherReading={['nea-moisturizing', 'nice-cg57-patients']}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/40">
            Layers
          </h2>
          <div className="space-y-3">
            {LAYERS.map((l) => (
              <button
                key={l.key}
                onClick={() => setOn((p) => ({ ...p, [l.key]: !p[l.key] }))}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  on[l.key]
                    ? 'border-clinical/30 bg-clinical/[0.05]'
                    : 'border-ink/10 bg-white/50 opacity-70'
                }`}
                aria-pressed={on[l.key]}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-lg text-ink">{l.name}</span>
                  <span className="text-xs text-ink/45">{l.sub}</span>
                </div>
                <p className="mt-1 text-sm leading-snug text-ink/70">{l.role}</p>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/40">
            Your routine, in order
          </h2>
          <div className="rounded-xl border border-ink/10 bg-paper p-5">
            <div className="mb-3 text-sm font-medium text-ink/70">
              Step 0 · Bathe, then pat damp — don't rub dry.
            </div>
            {active.length === 0 ? (
              <p className="text-sm italic text-ink/50">
                No layers selected. The base of care is missing.
              </p>
            ) : (
              <ol className="space-y-2">
                {active.map((l, i) => (
                  <li key={l.key} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-clinical/15 font-serif text-sm text-clinical">
                      {i + 1}
                    </span>
                    <span className="text-ink/85">
                      {l.name} <span className="text-ink/45">— {l.sub}</span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
            {!on.occlusive && active.length > 0 && (
              <p className="mt-4 text-sm text-anecdotal">
                Without an occlusive on top, the water you just drew in evaporates faster.
              </p>
            )}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink/55">
            NICE's patient guidance: use emollients daily, generously, more than any other treatment,
            and choose unperfumed. The European guideline calls this soak-and-seal the essence of
            treatment.
          </p>
        </section>
      </div>

      <Cite ids={['euroguiderm-emollients', 'nea-moisturizing', 'nice-cg57-patients']} />
    </Screen>
  )
}
