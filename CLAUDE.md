# OneIAS — rules for every change

OneIAS (oneias.com) is a free UPSC + UPPCS preparation site built in public by Raja, a full-time aspirant
(UPPCS 2027, UPSC CSE 2028). Changes usually arrive as short prompts from his phone. Every merge to `main`
deploys to production on Vercel, so keep changes small, working and on-brand.

## Stack
- Next.js (App Router) + React 19, TypeScript. No CSS framework: inline styles + `app/globals.css` tokens.
- Pages live in `app/**/page.tsx`. The shared sidebar is `components/Sidebar.tsx`.
- `design/*.dc.html` are the original design screens (from the Claude design canvas).
  `scripts/dc2tsx.py` converts one into a page; `scripts/build_pages.sh` regenerates all.
  **Don't regenerate a page that has been hand-edited** unless asked — edit the `.tsx` directly.
- Generated pages are class components (`class Logic extends React.Component`) with a `renderVals()` method that
  returns everything the JSX reads as `v.*`; keep that pattern inside them. New pages may use function components
  with hooks (see `app/pyq-maps/page.tsx`).

## Data (real, from Raja's PYQ depth-map artifacts)
- `public/data/upsc-prelims.json` — 1,400 UPSC Prelims GS-I questions 2013–2026 (1,377 with exact text, options, answer),
  each with `wt` (N news / L likely / S static) and `why` (why it was asked); `lines` hold verdict, prepare, pattern notes.
- `public/data/uppcs-prelims.json` — 1,200 UPPCS Prelims questions 2018–2025: topic, answer, fact, source `url`
  (no full text/options yet; `flag` = disputed key, `alt` = 2025 booklet-series number).
- `public/data/upsc-mains.json`, `public/data/uppcs-mains.json` — GS-I and GS-II Mains questions with exact text, marks,
  syllabus line, `why` ("E|…" news / "S|…" static). `vp: 1` = wording summarised — always show the "verify" label.
- Pages fetch these files at runtime; to add questions, edit the JSON (keep the same fields) — never invent questions.

## Routes
| Section | Route |
|---|---|
| Home | `/` |
| My desk | `/desk`, `/progress` |
| Prelims | `/pyq-maps`, `/prelims/test-centre`, `/prelims/drill`, `/prelims/mistakes`, `/prelims/map-practice`, `/prelims/plate-tectonics` |
| Mains | `/pyq-maps`, `/mains/answer-lab`, `/mains/decoder`, `/mains/error-book` |
| Revise & connect | `/revision`, `/library`, `/community` |

A new page must also be added to the `NAV` list in `components/Sidebar.tsx`, under Prelims or Mains.

## Labs (static 3D tools)
- `public/lab-files/plate-tectonics/` is the Plate Tectonics Lab: a standalone Three.js page (globe, 3D sections, tours,
  practice, PYQs) served at `/lab-files/plate-tectonics/index.html`. Its overview page is `/prelims/plate-tectonics`.
  Content lives in `js/data.js`; plate boundaries are Bird (2003) PB2002. The 3D globe and sections keep a dark viewport
  (space and rock), everything around them follows the light design rules.

## Design rules (do not break)
- Light theme only. Background `#F6F7FB`, cards white with `1px solid #E2E6EF` and 16–20px radius,
  ink `#0F1B2D`, muted `#556175`, accent blue `#2448C8` (dark `#1B379C`, tint `#E8EEFD`),
  violet `#7C4DDB`/`#F1EBFE` for "marked"/"trap", amber `#E8A33D` only for "revealed answer".
- **Never use red or green** for mistakes/corrections — Raja finds red discouraging. Wrong = struck through
  + violet/grey; right = blue. Colours must differ in lightness, not hue alone.
- **Never black + orange** (rejected look). Headings: Space Grotesk; body: Inter.
- No emoji, no gradient washes. Real `<button>`/`<a href>`; touch targets ≥ 44px; pages must work at phone width
  (flex-wrap rows; wide tables in an `overflow-x:auto` box).

## Content rules (exam accuracy matters more than features)
- PYQs must use the **exact official wording**, year and marks. Never invent or paraphrase a PYQ.
  If unsure of wording, mark it `[verify wording]` rather than guessing.
- Facts in drills/explanations cite their Article/Act/judgment (e.g. "Art. 109(1)").
- UPSC and UPPCS are always labelled separately. Marking: UPSC +2/−0.66; UPPCS +1.33/−0.44.
- Placeholders for unknown numbers are written as `[n]`, never made-up statistics.
- India maps: production must use Survey of India official boundaries (current map data is a prototype).

## Before you finish any change
1. `npm run build` must pass.
2. Keep the change to what was asked; describe it in the PR in plain words.
3. Open a PR (Vercel posts a preview link). Raja merges from his phone; merge = live.
