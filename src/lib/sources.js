import sourcesData from '../../content/sources.json'

// Single source of truth for citations. The JSON lives at content/sources.json
// (per the addendum, Change 3) so Dan can edit evidence without touching code.
export const SOURCES = sourcesData

const byId = Object.fromEntries(SOURCES.map((s) => [s.id, s]))

export function getSource(id) {
  const s = byId[id]
  if (!s && import.meta.env.DEV) {
    console.warn(`[sources] unknown source id: "${id}"`)
  }
  return s
}

export function getSources(ids) {
  return ids.map(getSource).filter(Boolean)
}

// The five evidence levels, in the order the addendum lists them.
export const EVIDENCE = {
  clinical: {
    label: 'Clinical',
    blurb: 'Stated in a guideline, or shown in a study the guidelines rest on.',
  },
  research: {
    label: 'Research',
    blurb: 'Studies that are not (yet) written into the guidelines.',
  },
  anecdotal: {
    label: 'Anecdotal',
    blurb: "One person's or a community's report about whether a remedy works.",
  },
  observed: {
    label: 'Observed',
    blurb: 'A first-person record of what was and was not said in a visit. A fact about the care received — not a claim about a remedy.',
  },
  opinion: {
    label: 'Opinion',
    blurb: "An argument about the field, not a clinical claim.",
  },
}

export const EVIDENCE_ORDER = ['clinical', 'research', 'anecdotal', 'observed', 'opinion']
