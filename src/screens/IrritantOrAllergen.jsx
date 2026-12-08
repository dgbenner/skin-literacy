import Screen from '../components/Screen.jsx'
import Cite from '../components/Cite.jsx'

const ROWS = [
  ['What drives it', 'Direct chemical or physical damage to the skin', 'A delayed, type-IV immune reaction'],
  ['Who can get it', 'Anyone, given enough dose and time', 'Only someone already sensitised to that substance'],
  ['Dose and duration', 'The main lever — more exposure, more reaction', 'A tiny exposure can set off a sensitised person'],
  ['Timing', 'Often faster after contact', 'Delayed — builds over a day or more'],
  ['Confirmatory test', 'None — it is a clinical judgement', 'Patch testing can confirm the specific allergen'],
]

export default function IrritantOrAllergen() {
  return (
    <Screen
      eyebrow="Two mechanisms, told apart"
      title="Irritant or allergen?"
      lede="“Contact dermatitis” hides two different things. Irritant contact dermatitis is direct damage. Allergic contact dermatitis is an immune reaction to something you have become sensitised to. The workups are different, and both can look like eczema."
      furtherReading={['dermnet-roat']}
    >
      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white/70 shadow-sm">
        <div className="grid grid-cols-3 border-b border-ink/10 bg-ink/[0.03] text-sm font-semibold text-ink/70">
          <div className="p-3 md:p-4" />
          <div className="p-3 md:p-4">Irritant (ICD)</div>
          <div className="p-3 md:p-4">Allergic (ACD)</div>
        </div>
        {ROWS.map(([label, icd, acd], i) => (
          <div
            key={label}
            className={`grid grid-cols-3 text-sm ${i % 2 ? 'bg-white/40' : ''}`}
          >
            <div className="p-3 font-medium text-ink/60 md:p-4">{label}</div>
            <div className="p-3 leading-snug text-ink/80 md:p-4">{icd}</div>
            <div className="p-3 leading-snug text-ink/80 md:p-4">{acd}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-ink/10 bg-paper px-6 py-5 text-ink/75">
        <p className="leading-relaxed">
          Irritant contact dermatitis is the most common form and has no confirmatory test. NICE
          advises suspecting allergic contact dermatitis when eczema that was controlled gets worse,
          or when topical treatments themselves cause a reaction. If you suspect a leave-on product,
          the <span className="font-medium">Self-test lab</span> walks through a patient-run first check.
        </p>
      </div>

      <Cite ids={['icd-review-patel-2022', 'icd-acd-table', 'nice-cg57', 'dermnet-roat']} />
    </Screen>
  )
}
