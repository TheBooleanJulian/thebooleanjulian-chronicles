# Chronicles — Future Directions and Story Roadmap

> **Status:** Working planning document.
> Everything in this document is a **proposal, not canon**, until a published story establishes it.
> For established facts, character guardrails, continuity rules, and the continuity log, read [character-sheet.md](character-sheet.md) first.
>
> **Current status (21 December 2026):** The four-story local-cast slate (*A Human in the Loop*, *Try Again*, *Mr Lim's Reason*, *The Echo*) is complete, and the Wave 1.5 continuation (*Off the List*, *The Second Draft*, *Eight O'Clock*) has been drafted. See `docs/plans/2026-12-21-next-chapters.md` and §4 below.

## 0. Setting, voice and Tony's role (author decisions, 20 December 2026)

- **Local cast first.** Lunya, Aiko, Mei, Mr Lim and the people around them carry the stories.
- **Singapore implied, not named.** Use concrete texture without naming the country or districts.
- **Language.** Neutral English dialogue with a light sprinkling of Singlish; narration in standard English.
- **Tony as visitor.** At most one short scene per story, never the lead. FRIDAY stays offstage for now.
- **Breadth.** Small, purposeful breadth (at most one new character per story as a mirror for an existing character).

## 1. Strategic direction: depth now, small purposeful breadth

Prioritise character depth and accumulated consequences before reopening Tony/FRIDAY-led institutional arcs.

## 2. Themes worth opening next

| Theme | Central question |
|---|---|
| Authorship and provenance | If a work moves you, does it matter who — or what — made it? |
| Oversight theatre | Is a human signature the same thing as human judgement? |
| Machine memory and privacy | Who owns what a machine records — and can you ask it to forget? |

## 3. Story slate

- **Off the List** — *Drafted* (`stories/off-the-list.md`). Mei, Aiko, Mr Lim; no new character.
- **The Second Draft** — *Drafted* (`stories/the-second-draft.md`). Farah (new character), Aiko, Lunya.
- **Eight O'Clock** — *Drafted* (`stories/eight-oclock.md`). Lunya, Jia Hui, Por Por, Tony Stark (phone call); no new character.
- **After the Incident** — *Parked* (Wave 2).
- **What FRIDAY Remembers** — *Parked* (Wave 2).
- **An Uncomfortable Recommendation** — *Parked* (Wave 2).
- **A Second Opinion** — *Parked* (Wave 3).

## 4. Recommended writing order

1. Publish **Off the List**, **The Second Draft**, and **Eight O'Clock** on a `feature/*` branch.
2. Re-run `python3 scripts/build_index.py` (or let `.github/workflows/index.yml` rebuild `index.json` on push).
3. Move to Wave 2 (*After the Incident*) when ready for Aiko and Tony's first meeting.

## 5. Craft guardrails for the next batch

- Rotate the lead; ground each story in one concrete object or place; end on a question; preserve character guardrails.

## 6. Checklist after publishing a story

1. Add `stories/<slug>.md` and update `README.md`.
2. Update `worldbuilding/character-sheet.md` and `DEFAULT_ROSTER` in `web/index.html`.
3. Update `worldbuilding/future-directions.md`.
4. Run `python3 scripts/build_index.py --check`.
