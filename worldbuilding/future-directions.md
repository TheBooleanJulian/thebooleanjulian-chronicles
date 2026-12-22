# Chronicles — Future Directions and Story Roadmap

> **Status:** Working planning document.
> Everything in this document is a **proposal, not canon**, until a published story establishes it.
> For established facts, character guardrails, continuity rules, and the continuity log, read [character-sheet.md](character-sheet.md) first.
>
> **Current status (21 December 2026):** The four-story local-cast slate (*A Human in the Loop*, *Try Again*, *Mr Lim's Reason*, *The Echo*) is complete, the Wave 1.5 continuation (*Off the List*, *The Second Draft*, *Eight O'Clock*) is published, and *The Wednesday Word* (Lunya/Por Por) continues it. Next slate seeds are in §3–§4 below.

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
- **The Wednesday Word** — *Drafted* (`stories/the-wednesday-word.md`). Lunya, Por Por; no new character. The app learns Por Por's Cantonese from her corrections; one word withheld.
- **Farah's answer** — *Published*. Farah, Aiko. The imprint replies: redlines accepted, royalties refused; Farah decides what a ramp with the top door open is worth.
- **The first monthly log** — *Published*. Mei, Aiko, Mr Lim. Mei's first root-cause mismatch sheet reaches Mr Lim's desk.
- **Jia Hui, timed** — *Published*. Lunya, Jia Hui. Second unaided timed test; finishing at a lower mark, and whether that feels like winning.
- **March, across the road** — *Published* (slate closer). Mei, Mr Lim, Aiko. The tender result and the promised straight conversation, log on the table, no slides.
- **After the Incident** — *Published* 22 Dec 2026 (Wave 2 opener, ahead of slate).
- **What FRIDAY Remembers** — *Parked* (Wave 2).
- **An Uncomfortable Recommendation** — *Parked* (Wave 2).
- **A Second Opinion** — *Parked* (Wave 3).

## 4. Recommended writing order

1. Publish **The Wednesday Word** on a `feature/*` branch; re-run `python3 scripts/build_index.py` (or let `.github/workflows/index.yml` rebuild `index.json` on push).
2. Write the next slate in order: Farah's answer → the first monthly log → Jia Hui, timed → March, across the road. No new named characters; Farah's payoff comes before further breadth.
3. Move to Wave 2 (*After the Incident*) when ready for Aiko and Tony's first meeting.

## 5. Craft guardrails for the next batch

- Rotate the lead; ground each story in one concrete object or place; end on a question; preserve character guardrails.

## 6. Checklist after publishing a story

1. Add `stories/<slug>.md` and update `README.md`.
2. Update `worldbuilding/character-sheet.md` and `DEFAULT_ROSTER` in `web/index.html`.
3. Update `worldbuilding/future-directions.md`.
4. Run `python3 scripts/build_index.py --check`.
