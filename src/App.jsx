import { useEffect, useState } from 'react'
import Loop from './screens/Loop.jsx'
import FourPillars from './screens/FourPillars.jsx'
import IrritantOrAllergen from './screens/IrritantOrAllergen.jsx'
import SelfTestLab from './screens/SelfTestLab.jsx'
import Ladder from './screens/Ladder.jsx'
import MoisturizationBuilder from './screens/MoisturizationBuilder.jsx'
import Lookalikes from './screens/Lookalikes.jsx'
import WhyEducation from './screens/WhyEducation.jsx'
import Sources from './screens/Sources.jsx'

const NAV = [
  { id: 'loop', label: 'The Loop', Comp: Loop },
  { id: 'pillars', label: 'Four pillars', Comp: FourPillars },
  { id: 'contact', label: 'Irritant or allergen', Comp: IrritantOrAllergen },
  { id: 'lab', label: 'Self-test lab', Comp: SelfTestLab },
  { id: 'ladder', label: 'The Ladder', Comp: Ladder },
  { id: 'moisture', label: 'Moisturization builder', Comp: MoisturizationBuilder },
  { id: 'lookalikes', label: 'Lookalikes', Comp: Lookalikes },
  { id: 'education', label: 'Why education matters', Comp: WhyEducation },
  { id: 'sources', label: 'Sources', Comp: Sources },
]

function currentId() {
  const h = window.location.hash.replace('#', '')
  return NAV.some((n) => n.id === h) ? h : 'loop'
}

export default function App() {
  const [active, setActive] = useState(currentId)

  useEffect(() => {
    const onHash = () => setActive(currentId())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function go(id) {
    window.location.hash = id
    setActive(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const Active = (NAV.find((n) => n.id === active) || NAV[0]).Comp

  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-ink/10 bg-white/50 backdrop-blur md:sticky md:top-0 md:h-screen md:w-64 md:flex-none md:border-b-0 md:border-r">
        <div className="px-5 pt-6 md:pt-8">
          <button onClick={() => go('loop')} className="text-left">
            <div className="font-serif text-xl leading-none text-ink">Skin Literacy</div>
            <div className="mt-1 text-[11px] uppercase tracking-widest text-ink/40">
              guidelines · observed · you decide
            </div>
          </button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 py-4 md:mt-4 md:flex-col md:gap-0.5 md:overflow-visible md:px-3">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition md:whitespace-normal ${
                active === n.id
                  ? 'bg-ink text-paper'
                  : 'text-ink/70 hover:bg-ink/[0.06]'
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <p className="hidden px-5 pb-6 text-[11px] leading-relaxed text-ink/40 md:block">
          Educational tool. Not medical advice; it does not replace a clinician. Every claim links to
          its source.
        </p>
      </aside>

      <main className="min-w-0 flex-1">
        <Active />
      </main>
    </div>
  )
}
