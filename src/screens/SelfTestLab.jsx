import { useState } from 'react'
import Screen from '../components/Screen.jsx'
import Cite from '../components/Cite.jsx'

// Safety gates taken from the DermNet open application test guidance.
const GATES = [
  'The test skin is clear right now — no dermatitis on the spot I will use.',
  'I am not taking oral antihistamines, oral steroids, or immune-modulating medicine.',
  'I will not put any steroid or calcineurin cream on the test spot while testing.',
  'I am testing a leave-on product (a moisturiser, cream or cosmetic) — not something that is rinsed straight off.',
]

export default function SelfTestLab() {
  const [checked, setChecked] = useState(() => GATES.map(() => false))
  const ready = checked.every(Boolean)

  function toggle(i) {
    setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)))
  }

  return (
    <Screen
      eyebrow="A first check you can run yourself"
      title="Self-test lab"
      lede="The repeated open application test (ROAT) is a patient-run way to see whether a leave-on product is bothering your skin. It is a first look, not a diagnosis — a positive result points you toward formal patch testing."
      furtherReading={['dermnet-roat']}
    >
      <section className="rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-sm">
        <h2 className="font-serif text-xl text-ink">Before you start</h2>
        <p className="mt-1 text-sm text-ink/60">
          All four need to be true, or the result will not mean much.
        </p>
        <ul className="mt-4 space-y-3">
          {GATES.map((g, i) => (
            <li key={i}>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={checked[i]}
                  onChange={() => toggle(i)}
                  className="mt-1 h-4 w-4 accent-clinical"
                />
                <span className="leading-relaxed text-ink/80">{g}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={`mt-6 rounded-2xl border p-6 transition ${
          ready ? 'border-clinical/30 bg-clinical/[0.04]' : 'border-ink/10 bg-ink/[0.03] opacity-60'
        }`}
        aria-live="polite"
      >
        <h2 className="font-serif text-xl text-ink">
          {ready ? 'The protocol' : 'The protocol — check the four boxes above to unlock'}
        </h2>
        <ol className="mt-4 space-y-3 text-ink/80">
          {[
            'Pick a spot on hairless skin without dermatitis — the inner forearm or the crease of the elbow works well.',
            'Apply a small, consistent amount of the product to the same marked area twice a day.',
            'Keep it up for up to 7 days. Note anything each day — redness, bumps, itch, nothing at all.',
            'A reaction within hours leans toward irritant; a reaction that builds over days leans toward allergy.',
            'Any clear positive is a signal to ask for formal patch testing — not a final answer on its own.',
          ].map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="font-serif text-lg text-clinical">{i + 1}</span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-6 text-sm leading-relaxed text-ink/55">
        Standardising the area and the amount makes the result easier to read; ROAT is held to
        reflect real-life use better than a one-off patch test. It does not replace a clinician.
      </p>

      <Cite ids={['dermnet-roat', 'roat-standardization']} />
    </Screen>
  )
}
