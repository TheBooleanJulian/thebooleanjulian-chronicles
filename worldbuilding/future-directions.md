# Chronicles — Future Directions and Story Roadmap

> **Status:** Working planning document.
> Everything in this document is a **proposal, not canon**, until a published story establishes it.
> For established facts, character guardrails, continuity rules, and the continuity log, read [character-sheet.md](character-sheet.md) first.
>
> **Current status (20 December 2026):** *The Cost of Progress*, *The Things We Delegate*, and *The Photograph That Wasn't Taken* have been published, completing the initial next-three sequence. **Direction updated:** the stories now centre the local cast, with Singapore implied through detail, light Singlish in dialogue and Tony as an occasional visitor. *A Human in the Loop*, *Try Again*, *Mr Lim's Reason* and *The Echo* were published on 21 December 2026. See §0 and the revised order in §4. The full plan is in [docs/plans/2026-12-20-next-chapters.md](../docs/plans/2026-12-20-next-chapters.md).

## 0. Setting, voice and Tony's role (author decisions, 20 December 2026)

- **Local cast first.** Lunya, Aiko, Mei, Mr Lim and the people around them carry the stories.
- **Singapore implied, not named.** Use concrete texture: kopitiam and hawker centres, HDB void decks and corridors, the MRT, park connectors, PayNow, parents' WhatsApp groups, PSLE/O-level and tuition pressure, retraining courses. Verify any real scheme, policy or institution before naming it; otherwise keep it generic.
- **Language.** Neutral English dialogue with a light sprinkling of Singlish where it suits the speaker. Every line must stay understandable to non-native readers from the word or its context, with no glossaries. Narration stays standard English. Suggested register: Mei and Mr Lim slightly more colloquial; Lunya dry and mostly standard; Aiko in between.
- **Tony as visitor.** At most one short scene per story, never the lead. He appears in person, on a call, or as a quoted talk, to move the plot or make one pro-AI point that the local cast must answer. He is pro-AI with safeguards, remains fallible, and Ultron stays backstory. FRIDAY stays offstage for now.
- **Breadth.** Each new character is a mirror for an existing one. This slate adds two (a student, a grandparent) across four stories.

## How to use this document

- Use this document for **creative direction** — which themes to open next, which stories to prioritise, and how to sequence them.
- Use [character-sheet.md](character-sheet.md) for **canon** — what has actually been published, who the characters are, and what must not be contradicted.
- When a story is published, update the character sheet (profiles, relationship map, open questions, continuity log), this roadmap (mark the seed as written and adjust what comes next), and the README story table. `index.json` is rebuilt automatically on push, or locally with `python3 scripts/build_index.py`.
- Do **not** treat professions, backstories, new character names, or new relationships described here as established facts. They are author decisions. If a story introduces one, record it in the character sheet.

---

## 1. Strategic direction: depth now, small purposeful breadth

The collection has two published stories and its strongest asset is the **Lunya ↔ Aiko argument**, with Tony Stark as the high-stakes foil. The next phase should invest in **depth**:

- Right now Lunya is "the sceptic", Aiko is "the optimist", and Tony is "the guilty builder". Depth is what turns those positions into people readers will follow.
- The character sheet's richest unanswered material is personal: Lunya's profession and what made her sceptical; Aiko's work and the limit of her optimism; how Lunya actually knows Tony.
- Every published story is a two-hander. That is a strength, not a limitation. New characters cost setup time, and the existing cast already carries strong chemistry.
- Stakes get sharper when the debate becomes personal. Lunya arguing against AI in the abstract is fine; Lunya's own skill slipping, or someone she cares about finding comfort in a chatbot, is a story.
- Tony and FRIDAY are already deep enough for now. Tony had a full story; FRIDAY's ambiguity is an asset — leave it intact until readers care enough to ask "what *is* she?" That question lands harder later than in story 3.

### Breadth rules — small and purposeful

- Introduce **one new character per story at most**, and only as a mirror for an existing character — never as a new lead.
- Ask: *does this issue need a relationship the current cast cannot authentically supply?* If an existing character can carry it, use them.
  - A displaced editor/worker exposes **Aiko's limit**.
  - A bereaved friend or relative exposes **Lunya's personal stake**.
  - Happy or a reviewer exposes **institutional pressure** on Tony.
- Do not promote a new character to recurring until a second story actually wants them back.
- Keep the child at the pond as a background echo, not a forced callback — unless a story earns it.
- Rule of thumb for this phase: **one new character per two stories**, and each one must be attached to an existing character's growth. Breadth is earned by depth.

---

## 2. Themes worth opening next

| Theme | Central question | Why it fits the existing universe |
|---|---|---|
| **Authorship and provenance** | If a work moves you, does it matter who — or what — made it? | Directly extends the model-credit line under each story and Aiko's copyright caveats. |
| **Hidden labour and material cost** | Who labels, moderates, powers, and cools the systems behind the convenience? | Puts weight behind Lunya's "who loses?" question without making Aiko a villain. |
| **Grief, care and synthetic intimacy** | When does an AI simulation comfort someone, and when does it replace the human duty to sit with them? | Lets Lunya face temptation, not just critique it. |
| **Skill atrophy and education** | Which human capabilities are worth keeping through deliberate practice? | Pays off the calculator/camera analogy and "tools extend or replace thinking". |
| **Oversight theatre** | Is a human signature the same thing as human judgement? | Stress-tests Tony's belief that people must remain accountable. |
| **Machine memory and privacy** | Who owns what a machine records — and can you ask it to forget? | FRIDAY's unexplained recording in *The Man Who Built Tomorrow* becomes a real consequence. |
| **Access and inequality** | Who gets a human in the loop, and who gets the automated yes/no? | Sharpens the "individual vs society" tension. |
| **Epistemic trust** | Once synthetic media is indistinguishable, what grounds belief? | Natural escalation from the dragonfly photograph motif. |
| **Moral influence without understanding** | Can an AI change minds it does not understand? | Extends Lunya's distinction between identifying uncertainty and understanding it. |

---

## 3. Story slate

Status notes: **Existing seed** means the seed already appears in [character-sheet.md](character-sheet.md) §9; this section expands it. **New proposal** is a new idea from this planning pass.

### Wave 1 — Everyday consequences (human-scale)

#### The Cost of Progress — *Written*
**Status:** Published in [stories/the-cost-of-progress.md](../stories/the-cost-of-progress.md).
- **Cast:** Aiko, Lunya, Mei (new character), Mr Lim (new character).
- **What the story does:** Aiko's small educational publisher is close to closing; her AI production suite pilot cuts production time from eight days to two, and the studio survives. Her colleague Mei, a production editor of eleven years, is then made redundant while the other staff and Aiko remain. Lunya does not gloat; she presses Aiko on the gap between the benefits she promised and the cost Mei bore. Aiko drafts *Transition options for production staff* but nothing is resolved.
- **Established canon:** Aiko works at a small educational publisher owned by Mr Lim; her exact job title remains open. Mei was made redundant and has an interview for a lower-paid admin role at a logistics firm. Aiko offered a reference; Mei did not absolve her.
- **Open question:** *Who decides who pays for progress — and what happens when those who decide are not the ones who pay?*

#### The Things We Delegate — *Written*
**Status:** Published in [stories/the-things-we-delegate.md](../stories/the-things-we-delegate.md).
- **Cast:** Lunya, Aiko; an incidental fruit seller.
- **What the story does:** Lunya's phone dies and she gets lost without her map app, which cracks open a larger unease: she is a teacher of eleven years who writes a model first draft for her students every term, and she recently used an AI assistant to draft the opening paragraph instead. She confesses this to Aiko, who does not gloat; she shares her own experience of nearly waiting for software to proofread for her, and helps Lunya distinguish extending a skill from losing it. Lunya chooses to write her next model first draft unaided, while still using navigation apps for some journeys.
- **Established canon:** Lunya teaches, has taught for eleven years, and writes a termly model first draft for her students. She uses AI for lesson slides, emails, and feedback summaries. A former literature teacher once made her rewrite a tidy but empty essay (*"You are hiding. Try again."*). She still uses AI and navigation tools selectively; she is not rejecting technology wholesale.
- **Open question:** *Which skills are worth keeping through deliberate practice — and how will we know when we have stopped choosing?*

#### The Photograph That Wasn't Taken - *Written*
**Status:** Published in [stories/the-photograph-that-wasnt-taken.md](../stories/the-photograph-that-wasnt-taken.md).
- **Cast:** Lunya, Aiko; an unnamed teenage photographer (the child at the pond, older, implied but left ambiguous).
- **What the story does:** At a park-connector photography exhibition, Aiko's unedited photo *Afternoon, Unedited* hangs in the Straight Frame category. A teenage girl draws a crowd with *The Pond, Remembered*, a generated dragonfly image in Open Canvas. Lunya asks what the image remembers, concedes the girl's authorship, and finds she prefers the girl's blurry, unsubmitted real dragonfly photo. Aiko and Lunya notice their own changed perspectives without settling the debate; Lunya chooses not to photograph a dragonfly they see at the pond.
- **Established canon:** Aiko took *Afternoon, Unedited* on the day of A Walk in the Park and entered it uncropped; she is unsure it belongs on a wall. The exhibition has two categories, Straight Frame and Open Canvas. The girl has been visiting the pond since childhood and claims (ambiguously) to be the child from A Walk in the Park; she keeps hundreds of real dragonfly photos, including a blurry one Lunya likes, and says she will think about printing it next year. Her name and exact age remain unestablished.
- **Open question:** *Is a captured moment worth more than an invented one - and who gets to decide which one is truer?*

#### The Second Draft — *Written*
**Status:** Published in [stories/the-second-draft.md](../stories/the-second-draft.md), adapted to the local cast: the publisher is Mr Lim's studio, and the work at stake is the late Mr Devan's backlist series (referenced, not a new on-page character).
- **Cast:** Aiko, Mr Lim, Mei, Lunya.
- **What the story does:** A distributor offers to license and AI-refresh forty backlist titles. The refresh removes Mr Devan's authorial fingerprints (his recurring character Uncle Ravi becomes "a shopkeeper"). Aiko drafts a counter-offer — facts may be refreshed, authorial matter may not; the cover carries an AI-assistance revision line; the estate is informed in writing and may refuse. Mr Lim agrees to send it.
- **Open question:** *If the meaning survives but the fingerprints don't, whose book is it?*

#### The Echo — *New proposal*
- **Cast:** Lunya, Aiko, a bereaved relative or elderly client (new character).
- **Premise:** A voice or companion system modelled on someone who has died or moved away. Aiko sees dignity, accessibility, and comfort; Lunya sees consent and substitution. Let Lunya be personally unsettled by someone she cares about finding peace in it.
- **Open question:** *Is synthetic comfort a kind of care, or a way of not showing up?*

### Wave 2 — Institutions and accountability

#### A Human in the Loop — *Written*
**Status:** Published in [stories/a-human-in-the-loop.md](../stories/a-human-in-the-loop.md) as an Aiko-led story set at the publisher. The original Tony/FRIDAY/reviewer version is parked.
- **Cast:** Aiko, Mei, Mr Lim.
- **What the story does:** A wrong answer key goes out under Aiko's approval (9 seconds, one of 212 pages that day). Mei gives her the checking habit nobody wrote down. Aiko asks Mr Lim for a slower, checked workflow; he asks who pays.
- **Open question:** *What makes oversight real — time, authority, information, or someone who has done the work by hand?*

#### What FRIDAY Remembers — *New proposal*
- **Cast:** FRIDAY, Lunya, Tony.
- **Premise:** A legal or security request forces disclosure of FRIDAY's recordings — including the conversation from *The Man Who Built Tomorrow*. Everyone must decide what she is: a witness, a file, or a feature. Keep her personhood unresolved.
- **Open question:** *Who owns a machine's memory, and can it be asked to forget?*

#### An Uncomfortable Recommendation — *Existing seed expanded*
- **Cast:** FRIDAY, Tony, Lunya, board pressure.
- **Premise:** FRIDAY flags a risk in a commercially important product or partner that Tony would rather not hear. Tests whether an AI can challenge its operator — or only nag within its permissions.
- **Open question:** *Can a system that cannot disagree with you ever protect you from yourself?*

#### After the Incident — *Existing seed expanded*
- **Cast:** Tony, Lunya, Aiko.
- **Premise:** A hearing, memorial, or inquiry revisits Ultron — without bringing Ultron back. Natural place for **Aiko and Tony's first meeting**, and for Tony to account for what he actually changed. This can carry the universe's emotional centre.
- **Open question:** *Can responsibility that big ever be repaid, or only practised differently?*

### Wave 3 — Frontier questions

#### A Second Opinion — *Existing seed expanded*
- **Cast:** Lunya, Aiko, FRIDAY.
- **Premise:** Lunya tests whether FRIDAY can genuinely challenge Tony's assumptions rather than just validate them. Aiko helps design the test; Lunya distrusts the design. Ties directly to FRIDAY's final question in *The Man Who Built Tomorrow*.
- **Open question:** *Can an assistant ever give its operator a real second opinion?*

#### Chain of Command — *New proposal*
- **Cast:** Tony, Lunya, a first responder or clinician.
- **Premise:** A high-stakes emergency where an autonomous or predictive system acts faster than a human can understand. Grounded — triage, infrastructure, or transport — not a superhero punch-up.
- **Open question:** *How do you assign accountability to a decision made faster than comprehension?*

#### The Ledger — *New proposal*
- **Cast:** Aiko, Lunya, a data worker or community organiser.
- **Premise:** The model's invisible supply chain: labelling, moderation, energy, water, e-waste. Confronts Aiko's vision of "more time to create" with who does the work that makes it possible.
- **Open question:** *What does the convenience actually cost, and who lives outside the benefits?*

#### The Unfinished — *New proposal*
- **Cast:** Lunya, Aiko.
- **Premise:** A quieter, hopeful closer. They build or protect something together — a local guide, a class, a creative constraint — despite not settling the debate. Ends the cycle on agency rather than argument.
- **Open question:** *What can a sceptic and an optimist build together?*

---

## 4. Recommended writing order

### Next stories (revised 20 December 2026, local cast first)

*The Cost of Progress, The Things We Delegate, and The Photograph That Wasn't Taken are written. Recommended next, in order. Details are in [docs/plans/2026-12-20-next-chapters.md](../docs/plans/2026-12-20-next-chapters.md):*

1. **A Human in the Loop** — *Written* ([stories/a-human-in-the-loop.md](../stories/a-human-in-the-loop.md)).
2. **Try Again** — *Written* ([stories/try-again.md](../stories/try-again.md)). Introduced Jia Hui; Tony appeared only as a quoted viral clip.
3. **Mr Lim's Reason** — *Written* ([stories/mr-lims-reason.md](../stories/mr-lims-reason.md)). No new character; Tony via a recorded talk.
4. **The Echo** — *Written* ([stories/the-echo.md](../stories/the-echo.md)). Introduced Por Por, Lunya's Cantonese-speaking maternal grandmother.

*The four-story local-cast slate is complete. A second local slate was written on 21 December 2026 (see [docs/plans/2026-12-21-second-slate.md](../docs/plans/2026-12-21-second-slate.md)):*

5. **Two Afternoons** — *Written* ([stories/two-afternoons.md](../stories/two-afternoons.md)). Mei-led; resolves her freelance-offer answer (accepts on her own terms). No new character.
6. **The Second Draft** — *Written* ([stories/the-second-draft.md](../stories/the-second-draft.md)). Aiko-led authorship story; Mr Devan referenced only. No new on-page character.
7. **Eight O'Clock** — *Written* ([stories/eight-oclock.md](../stories/eight-oclock.md)). Lunya/Por Por follow-up to The Echo; the app learns Cantonese from Por Por. No new character.

*Next: plan a third slate before drafting further. Open threads: does Mei's quarter renew; does the distributor accept Aiko's counter-offer; Jia Hui's messy draft and how it is graded; whether Lunya's Wednesdays and eight o'clock voice notes last; the teenage photographer's blurry print ("next year").*

*Parked:* **After the Incident**, **What FRIDAY Remembers**, **An Uncomfortable Recommendation** and **A Second Opinion** are Tony/FRIDAY-led and stay parked while the local cast deepens. **The Second Draft** remains available.

5. Carry forward the current dynamic: Lunya is a teacher who deliberately keeps some first-draft practice unaided and has seen the cost of a transition close up; Aiko is a recovering optimist carrying the Mei decision and making things that are not for a client or deadline.

### Overall arc (about 8–10 stories, alternating scale)

**Personal** (*The Things We Delegate*, *The Echo*) → **Workplace** (*The Cost of Progress*, *The Photograph That Wasn't Taken*, *The Second Draft*) → **Institutional** (*A Human in the Loop*, *What FRIDAY Remembers*, *After the Incident*) → **Return** (*The Unfinished*).

The next-stories order above takes precedence if the two framings ever conflict.

### After the initial sequence

- Wave 2 starts with **A Human in the Loop** or **After the Incident** - introducing at most one recurring institutional figure and bringing Aiko and Tony into the same room.
- Keep every piece standalone-readable, but let consequences accumulate: Tony changed by the inquiry, Lunya changed by noticing what she had delegated, Aiko changed by the cost Mei bore and by making something unoptimised.
- Leave FRIDAY's personhood unresolved. Do not confirm self-awareness, disobedience, or independent motivation unless a deliberate story development earns it.
- The unnamed teenage photographer from The Photograph That Wasn't Taken is available to recur (keep her unnamed unless a story names her), but do not force her into a story that does not earn the return.

---

## 5. Craft guardrails for the next batch

- **Rotate the lead.** Not every story should be Lunya interrogating someone. Let Aiko be challenged, let Tony be right once, let FRIDAY carry a story almost on her own.
- **Give each story one concrete object or place** — dragonfly photo, park connector, board room, workshop, recording. The best moments in the existing stories are physical.
- **End on a question, not a verdict.** Both published stories do this; it is a signature of the collection.
- **Keep arguments defensible.** Each character should have a real position and an identifiable blind spot. Do not flatten the debate or make one side a strawman.
- **Preserve the character guardrails in [character-sheet.md](character-sheet.md):** Lunya is not an anti-technology caricature; Aiko is not a corporate spokesperson; Tony remains fallible and his Ultron history stays part of him; FRIDAY's competence is not proof of personhood; Ultron remains backstory unless deliberately revisited.
- **Introduce at most one new recurring figure per wave** so the cast stays tight — probably the child at the pond (aged up, only if earned) or a single worker/reviewer.
- **Do not silently invent canon** — professions, ages, family histories, locations, or past events — from these notes. Label proposals as proposals until a story establishes them.
- **Keep unresolved details unresolved** unless a story deliberately resolves them.

---

## 6. Checklist after publishing a story

1. Add `stories/<slug>.md` in the established format (`# Title`, italic subtitle, metadata, optional `*Date: ...*` last line, transparency credit when applicable) and add a row to the README story table.
2. Update [character-sheet.md](character-sheet.md): profiles, relationship map, beliefs matrix where relevant, open questions, and the story continuity log. Add any new character using the entry template and mark clearly what is newly established. The CUB sidebar roster auto-reads the `### 3.x Name` profile headings, so new named characters appear on the next load; also add them to `DEFAULT_ROSTER` in `web/index.html` as the fallback/cached first paint.
3. Update this roadmap: mark the seed as written, note any new canon decisions, and adjust the recommended next stories.
4. Run `python3 scripts/build_index.py` locally if needed (`--check` verifies it) — CI also rebuilds `index.json` on push.

---

*Planning notes only. Nothing here is canon until a published story says so.*
