import EvidenceTag from './EvidenceTag.jsx'
import Cite from './Cite.jsx'

// The signature of the whole tool: two kinds of fact stated side by side, and
// allowed to meet. Left = what the field's own guidelines say. Right = what was
// observed in care. The reader sees both on the same screen and draws the line.
export default function FactMeet({
  guideline,
  guidelineCites = [],
  observed,
  observedCites = [],
  meeting,
}) {
  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-ink/10 bg-white/70 shadow-sm">
      <div className="grid md:grid-cols-[1fr_1px_1fr]">
        <section className="p-6 md:p-7">
          <div className="mb-3 flex items-center gap-2">
            <EvidenceTag level="clinical" />
            <h3 className="font-serif text-sm font-medium text-ink/50">
              What the field's own guidelines say
            </h3>
          </div>
          <p className="font-serif text-lg leading-relaxed text-ink">{guideline}</p>
          <Cite ids={guidelineCites} label="In the guidelines" />
        </section>

        <div className="meet-rule hidden md:block" aria-hidden="true" />
        <div className="meet-rule h-px md:hidden" aria-hidden="true" />

        <section className="p-6 md:p-7">
          <div className="mb-3 flex items-center gap-2">
            <EvidenceTag level="observed" />
            <h3 className="font-serif text-sm font-medium text-ink/50">
              What was observed in care
            </h3>
          </div>
          <p className="font-serif text-lg leading-relaxed text-ink">{observed}</p>
          <Cite ids={observedCites} label="On the record" />
        </section>
      </div>

      {meeting && (
        <div className="border-t border-ink/10 bg-ink/[0.03] px-6 py-4 md:px-7">
          <p className="text-sm leading-relaxed text-ink/70">
            <span className="font-semibold text-ink/90">Where they meet.</span> {meeting}
          </p>
        </div>
      )}
    </div>
  )
}
