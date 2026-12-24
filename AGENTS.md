# AGENTS.md — TheBooleanJulian Chronicles

A personal collection of standalone short stories and reflections exploring technology, creativity, society, and the human experience, built around a shared story universe. Live reader: https://chronicles.thebooleanjulian.dev (Cloudflare Workers serving `web/`).

## Read these first, in order

1. `README.md` — repository layout, story format, deployment, how to add a story.
2. `worldbuilding/character-sheet.md` — established canon, character profiles, writing guardrails, continuity rules, open questions, continuity log.
3. `worldbuilding/future-directions.md` — current creative strategy, themes worth opening, story slate, recommended writing order, craft guardrails.

## Canon policy

- Published stories and the canon sections of `worldbuilding/character-sheet.md` are **established canon**.
- Everything in `worldbuilding/future-directions.md` is **proposal only**. Do not treat professions, ages, family histories, locations, new characters, or new relationships from planning notes as established facts.
- Keep proposals labelled as proposals until a published story establishes them.
- Preserve the character guardrails: Lunya is not an anti-technology caricature; Aiko is not an unquestioning AI evangelist; Tony remains fallible and his Ultron history stays part of him; FRIDAY's competence and recording behaviour do not prove consciousness or autonomy; Ultron remains backstory and is not returned or connected to FRIDAY without a deliberate story establishing it.
- Keep unresolved details unresolved unless a story deliberately resolves them. Do not contradict earlier encounters or tracked first meetings.
- When a story establishes a new fact, update `worldbuilding/character-sheet.md` (profiles, relationships, belief matrix where relevant, open questions, continuity log) and the story table in `README.md`.

## Current creative direction (as of December 2026)

- **Depth first:** deepen the existing characters — especially Lunya and Aiko — before expanding the ensemble. Allow only small, purposeful breadth: at most one new character per story, used as a mirror for an existing character; at most one new recurring figure per two stories.
- **Published so far:** `A Walk in the Park`, `The Man Who Built Tomorrow`, `The Cost of Progress`, `The Things We Delegate`, `The Photograph That Wasn't Taken`, `A Human in the Loop`, `Try Again`, `Mr Lim's Reason`, `The Echo`, `Off the List`, `The Second Draft`, `Eight O'Clock`, `The Wednesday Word`, `After the Incident`, `The Top Door`, `The Mismatch Sheet`, `The Last Five Minutes`, `Across the Road`, `The Second Tab`, `Three Mistakes`, `Ninety-One Per Cent`, `Soy Sauce`, `Ask First`.
- **Next stories:** Batch 3 is drafted (`docs/plans/2026-12-24-batch3-ask-first.md`) and no next slate is planned. Plan one before drafting (`worldbuilding/future-directions.md` §3a and §4; save it under `docs/plans/`). Current state to carry forward:
  - The studio runs 120 pages a day after June with the check kept, one book short. Mei is considering writing a book of mistakes from her own notebook, on her own terms; the log itself never leaves the building (Ask First).
  - Aiko and Tony have met by video call and once in person. Mei now has Farah's number; they have not spoken.
  - Farah's usage statements continue. She must never reveal the student she read about (The Second Tab).
  - Kavitha is Mei's strongest pupil. How to know when to stop looking is still an open lesson (Three Mistakes).
  - Jia Hui has a 66 and an *inconclusive* flag on her record. Her drafts, and what they say about her brother, stay private (Ninety-One Per Cent).
  - The voice app's learned Cantonese is behind a monthly fee, with sixty days to decide. Lunya and Second Aunt are reconciled (Soy Sauce).
- **Focus on the local cast:** the stories belong to Lunya, Aiko, Mei, Mr Lim and the people around them. Deepen them first.
- **Setting:** Singapore is implied through concrete detail (kopitiam, HDB void deck, MRT, hawker centre, PayNow, parents' WhatsApp groups, exam and tuition pressure). Do not name the country outright. Verify any real policy, scheme or institution before using it, or keep it generic.
- **Language:** dialogue is neutral English with a light sprinkling of Singlish (*lah*, *can*, *aiyah*, *wah*, *makan*, *paiseh*) where it fits the character. Every line must stay understandable to a reader who is not Singaporean, from the word itself or its context; no glossaries or footnotes. Narration stays in standard English.
- **Tony and FRIDAY:** Tony is a familiar pro-AI figure who visits occasionally, at most one short scene per story, never the lead. He appears to move the plot or make one point (in person, a call, a quoted talk). He is pro-AI with safeguards, stays fallible, and Ultron stays backstory. FRIDAY stays offstage for now; her ambiguity is an asset. The child-at-the-pond callback was used ambiguously in `The Photograph That Wasn't Taken`; keep her unnamed unless a future story names her, and do not force a return.
- **Craft:** rotate the lead; ground each story in one concrete object or place; keep arguments defensible and characters intellectually honest; end on a question, not a verdict; keep every story standalone-readable while letting consequences accumulate.

## Adding or editing stories

- Follow the format in `README.md`: `stories/<slug>.md` starting with `# Title`, followed by an italic `*subtitle*` (required for the reader preview), metadata, and an optional last line `*Date: 20 December 2026*` for sorting. Include a transparency credit naming the actual model that drafted the story when AI-generated; do not copy an earlier story's model credit (the earlier stories credit GPT-6 because they were generated with GPT-6).
- Add a row to the README story table.
- `index.json` is rebuilt automatically on push by `.github/workflows/index.yml` when `stories/**` or `scripts/build_index.py` changes on `main` or `dev`. Locally: `python3 scripts/build_index.py` (`--check` verifies it is current).
- After publishing, update `worldbuilding/character-sheet.md`, `worldbuilding/future-directions.md`, and the README story table.
- The CUB (Chronicles Universe Bible) landing-page roster automatically reads the character profiles (`### 3.x Name` headings) from `worldbuilding/character-sheet.md`. Add every new named character there so the sidebar updates; also update `DEFAULT_ROSTER` in `web/index.html` if a new character should appear before the live fetch completes.

## Repository workflow

- Branch flow: `feature/* → dev → main`. Never push directly to `main`. `dev` may lag behind `main`; check branch state first, and if `dev` is stale, base the feature branch on `main` (or bring `dev` up to date first) so the eventual `dev → main` PR contains only the new work.
- Use Conventional Commit messages (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- `main` is deployed by Cloudflare Workers Builds (`npx wrangler deploy`); the Worker serves `web/` plus the read counter and comments in `worker.js` (`/api/reads`, `/api/comments`, `/healthz`; data in schema `thebooleanjulian_chronicles` via Hyperdrive, see README). Run `npm test` after changing `worker.js`. The web reader fetches `index.json` for the library and `worldbuilding/character-sheet.md` for the Universe Bible page.
- Do not commit OS metadata files such as `desktop.ini` or `.DS_Store`.
