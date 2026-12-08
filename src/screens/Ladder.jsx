import Screen from '../components/Screen.jsx'
import Cite from '../components/Cite.jsx'

const RUNGS = [
  {
    rung: 'Base — always on',
    detail: 'Emollients / moisturisers, used daily even when the skin is clear, plus reducing known triggers. Everything above sits on top of this; it is never removed.',
    tone: 'bg-clinical/[0.06] border-clinical/25',
  },
  {
    rung: 'First medicine',
    detail: 'Topical corticosteroids matched to the site and severity, and topical calcineurin inhibitors, for flares.',
    tone: 'bg-white/70 border-ink/10',
  },
  {
    rung: 'Newer topicals',
    detail: 'Topical PDE-4 and JAK inhibitors, still applied to the skin rather than taken by mouth.',
    tone: 'bg-white/70 border-ink/10',
  },
  {
    rung: 'Phototherapy & systemics',
    detail: 'Light therapy and systemic medicines for disease the steps below cannot hold. The guidelines recommend against routine systemic corticosteroids.',
    tone: 'bg-white/70 border-ink/10',
  },
]

export default function Ladder() {
  return (
    <Screen
      eyebrow="Stepped care, read bottom-up"
      title="The Ladder"
      lede="Guidelines describe stepped care: start at the base, climb only as far as you need, and keep the base in place the whole way. The cheap, low-risk rung is the floor — not a consolation prize after the expensive options."
    >
      <div className="space-y-3">
        {[...RUNGS].reverse().map((r, idx) => {
          const n = RUNGS.length - idx
          return (
            <div
              key={r.rung}
              className={`flex items-start gap-4 rounded-2xl border p-5 shadow-sm ${r.tone}`}
              style={{ marginLeft: `${(n - 1) * 1.1}rem` }}
            >
              <span className="font-serif text-2xl text-ink/25">{n}</span>
              <div>
                <h2 className="font-serif text-lg text-ink">{r.rung}</h2>
                <p className="mt-1 leading-relaxed text-ink/75">{r.detail}</p>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-6 text-sm leading-relaxed text-ink/55">
        The point of showing the whole ladder: a jump straight to the top rung, with the base rung
        never taught, is a plan missing its floor.
      </p>

      <Cite ids={['aad-topical-2023', 'aad-systemic-2023', 'aaaai-acaai-2023', 'nice-cg57']} />
    </Screen>
  )
}
