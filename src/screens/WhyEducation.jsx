import Screen from '../components/Screen.jsx'
import Cite from '../components/Cite.jsx'
import EvidenceTag from '../components/EvidenceTag.jsx'

export default function WhyEducation() {
  return (
    <Screen
      eyebrow="The case for teaching"
      title="Why education matters"
      lede="This is not a soft extra. Structured patient education has been tested in randomized trials and it changes outcomes. That is the clinical fact. The argument about why it so often goes missing is kept separate, and marked as opinion."
      furtherReading={['eczema-care-online-site', 'nea-fact-sheets']}
    >
      <div className="rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-sm">
        <h2 className="font-serif text-xl text-ink">What the trials found</h2>
        <ul className="mt-3 space-y-3 text-ink/80">
          <li className="leading-relaxed">
            A six-week structured education programme across seven German hospitals (823 participants)
            improved severity more than usual care at one year.
          </li>
          <li className="leading-relaxed">
            Eczema Care Online — a free self-management website — improved eczema severity over usual
            care in two pragmatic randomized trials. It is the closest existing precedent for a tool
            like this one.
          </li>
          <li className="leading-relaxed">
            A scoping review collects the wider body of education trials and their outcomes.
          </li>
        </ul>
        <Cite ids={['staab-bmj-2006', 'eczema-care-online-bmj', 'ad-education-scoping']} />
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-opinion/40 bg-opinion/[0.04] p-6">
        <div className="mb-3 flex items-center gap-2">
          <EvidenceTag level="opinion" />
          <h2 className="font-serif text-lg text-ink/70">The argument (one person's)</h2>
        </div>
        <p className="leading-relaxed text-ink/80">
          Education works, it is cheap, and it is in the guidelines — yet the short visit squeezes it
          out first, and the incentives point toward what can be prescribed rather than what can be
          taught. Calling this out is an argument about the field, not a clinical finding, and it is
          labelled that way on purpose.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink/55">
          The harder language — the indictment — belongs in a letter, if its author wants that
          register. It is kept out of the tool itself, which states facts and lets the reader judge.
        </p>
      </div>
    </Screen>
  )
}
