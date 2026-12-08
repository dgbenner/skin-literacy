import Screen from '../components/Screen.jsx'
import Cite from '../components/Cite.jsx'

const PILLARS = [
  {
    key: 'avoidance',
    name: 'Avoidance',
    body: 'Find and reduce what provokes the skin — irritants, known allergens, friction, heat, the obvious triggers. Basic therapy includes steering clear of provocation factors.',
  },
  {
    key: 'moisturization',
    name: 'Moisturization',
    body: 'The daily base of care, used even when the skin looks clear. Generous, unperfumed, applied right after bathing to seal water in. Not a step you earn after the prescriptions fail.',
  },
  {
    key: 'prescription',
    name: 'Prescription',
    body: 'Topical and, higher up, systemic medicines for flares and for disease the base cannot hold on its own. One pillar of four — not the whole roof.',
  },
  {
    key: 'management',
    name: 'Management',
    body: 'The ongoing plan: what to do on a good week, what to do on a bad one, how to recognise a change, and when to come back. This is where education lives.',
  },
]

export default function FourPillars() {
  return (
    <Screen
      eyebrow="The shape of a real plan"
      title="Four pillars"
      lede="A complete plan rests on four supports, presented together — not a single prescription handed over at the door. Avoidance, moisturization, prescription, management."
      furtherReading={['nice-cg57-patients']}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {PILLARS.map((p, i) => (
          <div
            key={p.key}
            className="rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-sm"
          >
            <div className="mb-3 flex items-baseline gap-3">
              <span className="font-serif text-2xl text-ink/25">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="font-serif text-xl text-ink">{p.name}</h2>
            </div>
            <p className="leading-relaxed text-ink/75">{p.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-ink/10 bg-paper px-6 py-5 text-ink/75">
        <p className="leading-relaxed">
          Guidelines list all four. The joint AAAAI/ACAAI parameters put moisturization among their
          recommendations and favour over-the-counter moisturizers over prescription ones; NICE calls
          emollients the basis of management, to be used always, even when the skin is clear.
        </p>
      </div>

      <Cite ids={['eu-conference', 'aaaai-acaai-2023', 'nice-cg57']} />
    </Screen>
  )
}
