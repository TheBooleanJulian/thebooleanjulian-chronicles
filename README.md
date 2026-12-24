# TheBooleanJulian Chronicles

A growing collection of short stories, reflections, and thought-provoking writing by TheBooleanJulian.

## About

TheBooleanJulian Chronicles is a home for standalone pieces that explore technology, creativity, society, and the human experience that shape how we understand the world.

The collection brings ideas to life through accessible storytelling, contrasting perspectives, and everyday situations. Some pieces are reflective; others use fictional characters and conversations to examine larger questions.

## Screenshots

![Reader home page with the story list and the world guide](docs/screenshots/home.png)

## Stories

| Title | Summary |
|---|---|
| [A Walk in the Park](stories/a-walk-in-the-park.md) | Lunya, a staunch critic of AI, and Aiko, an enthusiastic innovator, debate the role of artificial intelligence in everyday life. |
| [The Man Who Built Tomorrow](stories/the-man-who-built-tomorrow.md) | Lunya challenges Tony Stark over his reliance on AI, exploring technological ambition, human responsibility, oversight, and the risks of unchecked automation. |
| [The Cost of Progress](stories/the-cost-of-progress.md) | Aiko's small publisher adopts an AI production suite to survive. When a colleague is made redundant, Aiko confronts who actually pays for the progress. |
| [The Things We Delegate](stories/the-things-we-delegate.md) | Lunya gets lost without her maps app and realises she can no longer start a first draft alone. Aiko helps her tell the difference between extending a skill and losing it. |
| [The Photograph That Wasn't Taken](stories/the-photograph-that-wasnt-taken.md) | At a park photography exhibition, Lunya and Aiko weigh Aiko's unedited photo and a girl's generated dragonfly image — and the blurry real photo nobody entered. |
| [A Human in the Loop](stories/a-human-in-the-loop.md) | A wrong answer in a workbook key goes out under Aiko's approval, nine seconds after she opened it. She phones Mei to learn the checking habit nobody wrote down. |
| [Try Again](stories/try-again.md) | A student hands Lunya a flawless, empty essay. Lunya gives her the words her own teacher once gave her, then has to ask whether they are fair when only the result gets marked. |
| [Mr Lim's Reason](stories/mr-lims-reason.md) | At his kopitiam table, Mr Lim tells Aiko why he never asked Mei what she wanted, and why a Tony Stark talk was never really his reason. |
| [The Echo](stories/the-echo.md) | Lunya's grandmother talks every night to an app that speaks in her late husband's voice, but not his Cantonese. Lunya came ready to hate it, and finds it has been turning up more often than she has. |
| [Off the List](stories/off-the-list.md) | Watching an unflagged mistake slip past her new workplace's software, Mei decides the terms on which she will answer Mr Lim's offer. |
| [The Second Draft](stories/the-second-draft.md) | An educational imprint offers to license an old friend's out-of-print stories as AI-levelled readers, splitting Aiko and Lunya over access and authorship. |
| [Eight O'Clock](stories/eight-oclock.md) | Caught between sixty-four moderation scripts, Jia Hui's ungraded draft, and Wednesday dinner with Por Por, Lunya hears an uncomfortable point from Tony Stark. |
| [The Wednesday Word](stories/the-wednesday-word.md) | The voice app has been learning Por Por's Cantonese from her own nightly corrections, faster than Lunya learns it on Wednesdays. One word, Por Por refuses to teach the phone. |
| [After the Incident](stories/after-the-incident.md) | A wrong circuit diagram goes out under Aiko's approval and into two parents' groups by eight-fifteen. She meets the man who built the tools. |
| [The Top Door](stories/the-top-door.md) | The imprint accepts Farah's redlines and refuses her royalties. She signs the flat fee with one condition: the turnstile still counts. |
| [The Mismatch Sheet](stories/the-mismatch-sheet.md) | Mei's first monthly log reaches Mr Lim's desk: thirty-one mismatches, seven columns, her own two misses included. |
| [The Last Five Minutes](stories/the-last-five-minutes.md) | Jia Hui's second unaided timed test ends with her own ending and a lower mark. She shows her mother the last paragraph first. |
| [Across the Road](stories/across-the-road.md) | March, the kopitiam, the ledger and the third log sheet, no slides: the tender result and the promised straight conversation. |
| [The Second Tab](stories/the-second-tab.md) | Farah's first usage statement arrives with a second sheet she was never meant to see. One of her readers has gone back to the last page eleven times. |
| [Three Mistakes](stories/three-mistakes.md) | Mei plants three errors for her class to find. They find three and put their pencils down. |
| [Ninety-One Per Cent](stories/ninety-one-per-cent.md) | Jia Hui's plainest, most honest essay is flagged as machine-made. Lunya holds the proof and has promised not to show it. |
| [Soy Sauce](stories/soy-sauce.md) | The voice app has been sold, and everything Por Por taught it now costs a monthly fee. |
| [Ask First](stories/ask-first.md) | A class wants a book of wrong pages and the studio needs one. This time Aiko asks Mei before she makes anything. |

## Worldbuilding

- [Character sheet and continuity bible](worldbuilding/character-sheet.md) — established characters, beliefs, relationships, canon notes, open questions, and future story connection ideas.
- [Future directions and story roadmap](worldbuilding/future-directions.md) — proposed themes, story seeds, recommended writing order, and craft guardrails (proposals only, not canon).

## Reading

- **Web reader:** a minimal, single-file reader lives in `web/` and is deployed to Cloudflare Workers (static assets, see `wrangler.jsonc`). It reads stories from this repository, so a new story appears without redeploying.
- **On GitHub:** stories are written in Markdown. Open any file in `stories/` to read it directly.

## Adding a story

1. Add `stories/<slug>.md`. Start with `# Title`, followed immediately by an italicised `*subtitle*` (required for the reader preview). Add any metadata after the subtitle. An optional last line `*Date: 20 December 2026*` sets the sort date.
2. Add a row to the table above.
3. `index.json` is rebuilt automatically on push by `.github/workflows/index.yml`. To rebuild locally: `python3 scripts/build_index.py` (`--check` verifies it is current).

## Deployment

Branch flow is `feature/*` → `dev` → `main`. Cloudflare Workers Builds deploys `main` with `npx wrangler deploy`. The Worker serves `web/` and adds one small API in `worker.js`:

- **Read counter:** `GET /api/reads` returns every story's count; `POST /api/reads/<slug>` adds one (the reader sends it once per browser per story, and only for slugs listed in `index.json` on `main`). Counts live in schema `thebooleanjulian_chronicles` of the shared Supabase project ([thebooleanjulian-db](https://github.com/TheBooleanJulian/thebooleanjulian-db)), reached through a Hyperdrive config as role `thebooleanjulian_chronicles_app`. No cookies or personal data are stored. Until the Hyperdrive line in `wrangler.jsonc` is filled in, the counter is off and the reader shows no counts.
- **Comments and upvotes:** under each story, anyone can post with a self-declared, unverified name (1–40 characters; comment 1–2000 characters, at most two links). `GET /api/comments/<slug>` lists visible comments with vote counts; `POST /api/comments/<slug>` adds one; `POST /api/comments/<id>/vote` with `{voter, up}` adds or removes an upvote, deduped by a random id the browser keeps in localStorage. Spam guards: a hidden honeypot field, per-IP Workers Rate Limiting (3 comments and 30 votes a minute, nothing stored), and a cap of 30 comments site-wide per 10 minutes. Comments post immediately; to remove one, set `hidden = true` on its row in `thebooleanjulian_chronicles.comments` in the Supabase table editor (the app role cannot edit or delete comments). No IPs, emails or accounts are stored. Same Hyperdrive switch as the counter: off until it is configured.
- `GET /healthz` checks the database.
- Tests: `npm install && npm test`. The comment SQL tests also run against a real Postgres when `TEST_DATABASE_URL` points at a scratch database with both thebooleanjulian-db chronicles migrations applied (connect as `thebooleanjulian_chronicles_app`); otherwise they are skipped.
Live at https://chronicles.thebooleanjulian.dev (custom domain declared in `wrangler.jsonc`; the first deploy creates the DNS record, provided `thebooleanjulian.dev` is a zone on the same Cloudflare account).

## Contributing

This repository is primarily a personal writing collection. Suggestions, corrections, and thoughtful discussion are welcome through GitHub Issues.

## Author

**TheBooleanJulian**

---

*Ideas, stories, and perspectives — one chapter at a time.*
