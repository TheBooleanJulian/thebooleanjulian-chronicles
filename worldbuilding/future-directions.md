# Chronicles — Future Directions and Story Roadmap

> **Status:** Working planning document.
> Everything in this document is a **proposal, not canon**, until a published story establishes it.
> For established facts, character guardrails, continuity rules, and the continuity log, read [character-sheet.md](character-sheet.md) first.
>
> **Current status (24 December 2026):** 23 stories. Batch 3 (*The Second Tab*, *Three Mistakes*, *Ninety-One Per Cent*, *Soy Sauce*, *Ask First*) took up the five threads Batch 2 left open. No next slate is planned; open threads are in §3a, and the parked Wave 2/3 seeds are in §3.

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

- **Off the List** — *Published* (`stories/off-the-list.md`). Mei, Aiko, Mr Lim; no new character.
- **The Second Draft** — *Published* (`stories/the-second-draft.md`). Farah (new character), Aiko, Lunya.
- **Eight O'Clock** — *Published* (`stories/eight-oclock.md`). Lunya, Jia Hui, Por Por, Tony Stark (phone call); no new character.
- **The Wednesday Word** — *Published* (`stories/the-wednesday-word.md`). Lunya, Por Por; no new character. The app learns Por Por's Cantonese from her corrections; one word withheld.
- **The Top Door** (working title "Farah's answer") — *Published* (`stories/the-top-door.md`). Farah, Aiko. Redlines accepted, royalties refused; she signs the flat fee with a quarterly usage statement.
- **The Mismatch Sheet** (working title "The first monthly log") — *Published* (`stories/the-mismatch-sheet.md`). Mei, Aiko, Mr Lim. Thirty-one mismatches; page 47 filed as "Not caught by: us".
- **The Last Five Minutes** (working title "Jia Hui, timed") — *Published* (`stories/the-last-five-minutes.md`). Lunya, Jia Hui. Own ending, 54.
- **Across the Road** (working title "March, across the road") — *Published* (`stories/across-the-road.md`; slate closer). Mei, Mr Lim, Aiko. Tender lost, school kept, Mei teaches from April.
- **The Second Tab** — *Batch 3* (`stories/the-second-tab.md`). Farah, her mother, Lunya (phone).
- **Three Mistakes** — *Batch 3* (`stories/three-mistakes.md`). Kavitha, Mei, Aiko, Mr Lim.
- **Ninety-One Per Cent** — *Batch 3* (`stories/ninety-one-per-cent.md`). Lunya, Jia Hui, her mother.
- **Soy Sauce** — *Batch 3* (`stories/soy-sauce.md`). Lunya, Por Por, Second Aunt.
- **Ask First** — *Batch 3* (`stories/ask-first.md`). Aiko, Mei, Mr Goh, Mr Lim, Tony Stark (in person).
- **After the Incident** — *Published* 22 Dec 2026 (`stories/after-the-incident.md`; Wave 2 opener, ahead of slate). Aiko, Mr Lim, Lunya, Tony (video call).
- **What FRIDAY Remembers** — *Parked* (Wave 2).
- **An Uncomfortable Recommendation** — *Parked* (Wave 2).
- **A Second Opinion** — *Parked* (Wave 3).

## 3a. Threads left open by Batch 3 (proposals for the next slate, not canon)

- **Mei and Farah.** Two women who insisted on being named, comparing terms. What each would tell the other to refuse.
- **The book of mistakes.** Whether Mei says yes, and how a convincing wrong page is made on purpose.
- **Day sixty.** Whether anyone pays for the voice app, and what eight o'clock sounds like afterwards.
- **The flag.** Jia Hui is tempted to write for the detector. Her brother may come home or call.
- **When to stop.** Mei's unanswered question, possibly taken to old man Chew in person.
- **The reread page.** The platform's reply to Farah, which she cannot verify without breaking the rule she kept.

### Older threads worth picking up (proposals, not canon)

The full list is in [character-sheet.md](character-sheet.md) §8. These have waited longest and touch the most characters.

- **Lunya and Mei meet.** They have been two sides of Aiko's conscience since The Cost of Progress and have never been in a room together.
- **Lunya's own paragraph.** She once put her name on an AI's opening. After Ninety-One Per Cent, her students may deserve to hear it.
- **What the clone told her.** Only the reader knows she talked to it alone. Second Aunt or Por Por might find out through the shared account.
- **The unflagged queue.** Mei teaches a studio to look past the screen and then clears one every morning.
- **The next exhibition.** A year on, the girl, the blurry dragonfly and Aiko's camera.
- **What FRIDAY kept.** The recording nobody asked for, if FRIDAY is ever brought back onstage.

## 4. Recommended writing order

1. Plan the next slate before drafting: choose from §3a or the parked Wave 2/3 seeds in §3, and save the plan as `docs/plans/YYYY-MM-DD-<name>.md`.
2. Keep breadth small: the last new named characters were Kavitha (Three Mistakes) and Mr Goh (Ask First). Jia Hui's mother and grandfather, and old man Chew at Mei's logistics firm, are unnamed background figures; name one only if a story needs it.
3. Publish each story on a `feature/*` branch and follow the §6 checklist, including the character sheet's profiles and open questions, not just its continuity log.

## 5. Craft guardrails for the next batch

- Rotate the lead; ground each story in one concrete object or place; end on a question; preserve character guardrails.

## 6. Checklist after publishing a story

1. Add `stories/<slug>.md` and update `README.md`.
2. Update `worldbuilding/character-sheet.md` (character profiles, relationships, open questions, story-seed table and continuity log) and, for a new named character, `DEFAULT_ROSTER` in `web/index.html`.
3. Update `worldbuilding/future-directions.md`.
4. Run `python3 scripts/build_index.py --check`.
