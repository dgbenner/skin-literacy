import Screen from '../components/Screen.jsx'
import Cite from '../components/Cite.jsx'

const CARDS = [
  {
    name: 'Seborrheic dermatitis',
    what: 'An inflammatory response to Malassezia yeast, which lives on everyone. Topical antifungals are the most common treatment, usually as ongoing maintenance.',
    note: 'Ketoconazole shampoo has the stronger trial evidence and a low relapse rate. Zinc pyrithione is the market leader and widely used, but its trial evidence is thinner — worth knowing before you choose.',
    cites: ['sd-treatment-review', 'ketoconazole-sd-review', 'cochrane-sd-bmj'],
  },
  {
    name: 'Malassezia folliculitis',
    what: 'Itchy, acne-like bumps from the same yeast overgrowing in follicles. Frequently misdiagnosed as acne. Humidity and occlusion feed it.',
    note: 'Diagnosed with dermoscopy, a KOH prep, a Wood\'s lamp, or simply by its response to antifungals. Most properly diagnosed cases clear fully on antifungals.',
    cites: ['mf-review-2025', 'mf-koh-review'],
  },
  {
    name: 'Tinea incognito',
    what: 'A true fungal infection whose appearance has been altered — and worsened — by steroid or calcineurin creams applied as if it were eczema.',
    note: 'This is the trap: a steroid can mask a fungal infection so it looks like eczema or seborrheic dermatitis, delaying the treatment that would actually work.',
    cites: ['tinea-incognito-review'],
  },
]

export default function Lookalikes() {
  return (
    <Screen
      eyebrow="When it isn't eczema"
      title="Lookalikes"
      lede="Several fungal conditions mimic eczema — and one of them is made worse by the very creams prescribed for eczema. Knowing the lookalikes is part of knowing why a treatment might not be working."
    >
      <div className="space-y-5">
        {CARDS.map((c) => (
          <article key={c.name} className="rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-sm">
            <h2 className="font-serif text-xl text-ink">{c.name}</h2>
            <p className="mt-2 leading-relaxed text-ink/80">{c.what}</p>
            <p className="mt-3 rounded-lg bg-ink/[0.03] px-4 py-3 text-sm leading-relaxed text-ink/70">
              {c.note}
            </p>
            <Cite ids={c.cites} />
          </article>
        ))}
      </div>
    </Screen>
  )
}
