# Skin Literacy: Addendum 01 (sources and testimony)

Date: 2026-12-08
Applies to: skin-literacy-handoff.md
For: Claude Code. Apply these changes on top of the original handoff. Everything not mentioned here stays as written.

---

## Change 1: New evidence level, "observed"

Add a fifth evidence level to `EvidenceTag.jsx` and to every content schema:

| Level | Meaning |
| --- | --- |
| clinical | Guideline or study |
| research | Studies, not in guidelines |
| anecdotal | One person's or a community's report about a remedy |
| **observed** | **First-person account of what happened in care. Fact about the care received.** |
| opinion | Dan's argument about the field |

"Observed" is not anecdotal. Anecdotal is a claim about whether a remedy works. Observed is a record of what was and was not said in a visit. Style it differently from anecdotal.

## Change 2: Replace Section 7 "Claims discipline" with this

The site states two kinds of fact side by side and lets them meet:

1. **What the field's own guidelines say.** Moisturization is a strong recommendation (AAD 2023). Emollient therapy is called the essence of every eczema treatment (EuroGuiDerm). Education programs reduce severity in randomized trials. Irritant and allergic contact dermatitis are separate mechanisms with separate workups. Fungal conditions mimic eczema, and steroids can mask and worsen them.
2. **What was observed in care.** Dan's record: 7+ dermatologists, repeat visits with some, over 8+ years. None explained a moisturization strategy, the difference between irritants and allergens, or OTC antifungals as maintenance. This is tagged **observed**.

The field knows it. It is in their published guidelines. The patient was not told. The reader sees both facts on the same screen.

Population data supports the observed record: in US national visit data from 1989 to 2008, moisturizers were recorded in about 16% of dermatologist visits for atopic dermatitis. Show it with the source's own caveat that recording may undercount advice given.

Language rules:
- "Withheld" is allowed when it sits next to the two facts above. The guideline links and the testimony are the evidence for it.
- No claims about what an individual clinician was thinking or intended.
- "Crime," "epistemic violence," "people die" stay out of the tool. They go in the letter if Dan wants that register.
- Pharmaceutical influence: state what Open Payments data shows (payment totals, association between payments and brand prescribing in studies). No claim that payments caused a specific prescription.

## Change 3: Replace `content/sources.json` with the file in this zip

`sources.json` in this zip is the starting set. Every entry has a URL. `verified: true` means the URL and the claim attached to it were checked on 2026-12-08. Dan should still read anything quoted on screen before public launch.

The `eu-conference` entry stays empty until Dan fills it in.

## Change 4: Where sources appear in the app

| Screen | Source ids to cite inline |
| --- | --- |
| The Loop | aad-topical-2023, euroguiderm-emollients, nice-cg57, namcs-otc-moisturizer, visit-duration-namcs, lapsley-bmj-2006, open-payments-jamaderm-2016, payments-prescribing-tnf |
| Four pillars (home or Loop) | eu-conference, aaaai-acaai-2023, nice-cg57 |
| Irritant or Allergen | icd-review-patel-2022, icd-acd-table, nice-cg57 (when to suspect ACD), dermnet-roat |
| Self-test lab | dermnet-roat, roat-standardization |
| The Ladder | aad-topical-2023, aad-systemic-2023, aaaai-acaai-2023, nice-cg57 |
| Moisturization builder | euroguiderm-emollients, nea-moisturizing, nice-cg57-patients |
| Lookalikes | sd-treatment-review, ketoconazole-sd-review, cochrane-sd-bmj, mf-review-2025, mf-koh-review, tinea-incognito-review |
| Why education matters (Loop or Home) | staab-bmj-2006, eczema-care-online-bmj, ad-education-scoping |
| Sources | all |

## Change 5: Add "Further reading" links

Each screen ends with a short list of patient-facing links (not just studies):

- National Eczema Association: moisturizing guide, patient fact sheets
- NICE CG57 patient page (UK, children, but plain-language emollient guidance)
- Eczema Care Online (free UK self-management site, tested in two randomized trials)
- DermNet open application test page
