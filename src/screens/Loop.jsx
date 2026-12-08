import Screen from '../components/Screen.jsx'
import FactMeet from '../components/FactMeet.jsx'
import Cite from '../components/Cite.jsx'

export default function Loop() {
  return (
    <Screen
      eyebrow="Start here"
      title="The Loop"
      lede="Two kinds of fact, side by side. On the left, what the field writes in its own guidelines. On the right, what was observed across years of care. The reader draws the line between them."
      furtherReading={['nea-moisturizing', 'nice-cg57-patients', 'eczema-care-online-site']}
    >
      <FactMeet
        guideline="Moisturizers are a strong recommendation, used alongside every prescription option. Basic emollient therapy is called the essence of every treatment of atopic eczema."
        guidelineCites={['aad-topical-2023', 'euroguiderm-emollients', 'nice-cg57']}
        observed="Across 7+ dermatologists and 8+ years of repeat visits, no moisturization strategy was explained — not which product, not how much, not when to apply it."
        observedCites={['founder-record']}
        meeting="The field knows moisturization is the base of care. It is written down. One patient, over many visits, was never walked through it."
      />

      <FactMeet
        guideline="In US national visit data, moisturizers were recorded in about 16% of dermatologist visits for atopic dermatitis — with the source's own caveat that a survey records what was documented and may undercount advice actually given."
        guidelineCites={['namcs-otc-moisturizer']}
        observed="A typical dermatology visit for skin disease runs about 15 minutes. A 10-minute appointment, one editorial notes, is not enough time for the education that managing eczema needs."
        observedCites={['visit-duration-namcs', 'lapsley-bmj-2006']}
        meeting="The base of care is cheap and well-established. The visit is short. What gets squeezed out first is the teaching."
      />

      <FactMeet
        guideline="Industry payments to dermatologists are large and public: the top paying companies are pharmaceutical manufacturers, and studies find an association between payments and higher branded-drug prescribing."
        guidelineCites={['open-payments-jamaderm-2016', 'payments-prescribing-tnf']}
        observed="You can look up the payments made to your own clinician in the CMS Open Payments database."
        observedCites={['open-payments-search']}
        meeting="This is an association in the data, not proof that any one payment caused any one prescription. It is shown so the reader can check their own clinician — nothing here claims to know what a doctor was thinking."
      />

      <div className="mt-10 rounded-xl border border-ink/10 bg-paper px-6 py-5">
        <h2 className="font-serif text-xl text-ink">The claim this tool is willing to make</h2>
        <p className="mt-2 leading-relaxed text-ink/75">
          When the guideline link and the care record sit next to each other, the word{' '}
          <strong>withheld</strong> is earned: the knowledge existed in the field's own documents,
          and the patient was not told. That is as far as it goes. No claim about intent. The
          harsher language — the argument about the field as a whole — is marked{' '}
          <em>opinion</em> and kept separate, on <span className="font-medium">Why education matters</span>.
        </p>
        <Cite ids={['aad-topical-2023', 'euroguiderm-emollients']} label="The evidence behind “withheld”" />
      </div>
    </Screen>
  )
}
