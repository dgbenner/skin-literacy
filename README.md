# Skin Literacy

A skin-literacy prototype. Its one move: put **what the field's own guidelines say** next to
**what was observed in care**, on the same screen, and let the reader draw the line. Every claim is
pinned to a source.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## How it's built

- **Vite + React + Tailwind.** No router — screens switch on a URL hash.
- **`content/sources.json`** is the single source of truth for every citation. Edit evidence there
  without touching components. `verified: true` means the URL and its claim were checked on
  2026-12-08.
- **Five evidence levels** — `clinical`, `research`, `anecdotal`, `observed`, `opinion`.
  `observed` (a first-person record of what was and wasn't said in a visit) is styled as a filled
  stamp, deliberately *not* like `anecdotal` (a remedy claim).

### Signature components

- `src/components/FactMeet.jsx` — the two-facts-side-by-side block.
- `src/components/EvidenceTag.jsx` — the evidence-level chips.
- `src/components/Cite.jsx` — inline citation list used under every claim.

### Screens (`src/screens/`)

The Loop · Four pillars · Irritant or allergen · Self-test lab · The Ladder ·
Moisturization builder · Lookalikes · Why education matters · Sources.

## Language rules (baked in)

- "Withheld" is used only where a guideline link and the care record sit together.
- No claims about what any individual clinician thought or intended.
- "Crime", "epistemic violence", "people die" stay **out** of the tool — that register belongs in a
  letter, not here. The one argumentative screen (*Why education matters*) tags its argument as
  `opinion`.

## Open threads

- The original `skin-literacy-handoff.md` this builds on was **not** in the handoff. Screens and
  framing are reconstructed from `_source/skin-literacy-addendum-01.md` and the concept doc. If the
  full handoff turns up, reconcile screen copy against it.
- `sources.json` entry `eu-conference` is a placeholder — needs event, year, speaker, session.
- Read anything quoted on screen in full before any public launch.

Source material handed over by Dan lives in `_source/` (kept, not deleted).
