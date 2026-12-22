// Chronicles reader on Cloudflare Workers. web/ is the reader (static assets); this file adds a read counter and comments.
//   GET  /api/reads          → {"reads": {"<slug>": n, ...}}   (cached 60 s at the edge and in the browser)
//   POST /api/reads/<slug>   → {"slug": "<slug>", "reads": n}  (the reader sends this once per browser per story)
//   GET  /api/comments/<slug>      → {"comments": [{id, name, body, created_at, votes}], "enabled": bool}
//   POST /api/comments/<slug>      {name, body, website(honeypot)} → 201 {"comment": {...}}
//   POST /api/comments/<id>/vote   {voter, up} → {"id", "votes", "voted"}
//   GET  /healthz            DB check
//   everything else          web/
//
// Data: schema thebooleanjulian_chronicles in the shared Supabase project (thebooleanjulian-db migrations 20261221090000 and
// 20261222090000), reached through the Hyperdrive config "thebooleanjulian-chronicles-db" as role thebooleanjulian_chronicles_app
// (select/insert/update on story_reads, select/insert on comments, select/insert/delete on comment_votes).
// Until the Hyperdrive binding is added to wrangler.jsonc, GETs return empty results and POSTs return 503, so the
// reader shows no counts and no comment box. No secrets.
import { withDb, dbCheck } from 'thebooleanjulian-bot-core/db';

const INDEX_URL = 'https://raw.githubusercontent.com/TheBooleanJulian/thebooleanjulian-chronicles/main/index.json';
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const NO_STORE = { 'Cache-Control': 'no-store' };

const json = (body, status = 200, headers = NO_STORE) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

export const hasDb = (env) => Boolean(env.SQL || env.HYPERDRIVE);

// Only count slugs that are actually published, so the table cannot be filled with junk rows.
// index.json on main is the list of published stories; Cloudflare caches the fetch for five minutes.
export async function publishedSlugs(fetchImpl = fetch) {
  const res = await fetchImpl(INDEX_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!res.ok) throw new Error(`index.json ${res.status}`);
  const data = await res.json();
  return new Set((data.stories || []).map((s) => s.slug));
}

export async function allReads(sql) {
  const rows = await sql`select slug, reads from thebooleanjulian_chronicles.story_reads`;
  return Object.fromEntries(rows.map((r) => [r.slug, Number(r.reads)]));
}

export async function addRead(sql, slug) {
  const rows = await sql`
    insert into thebooleanjulian_chronicles.story_reads (slug, reads) values (${slug}, 1)
    on conflict (slug) do update set reads = thebooleanjulian_chronicles.story_reads.reads + 1, updated_at = now()
    returning reads`;
  return Number(rows[0].reads);
}

// ---------- comments + upvotes ----------
// Names are self-declared and unverified. Moderation = set hidden = true in Supabase; the app role cannot edit or
// delete comments. Votes are deduped by a random 32-hex id the reader's browser keeps in localStorage.
const NAME_MAX = 40; // Workers treats every named export as an entrypoint: export functions only
const BODY_MAX = 2000;
const VOTER_RE = /^[0-9a-f]{32}$/;
const SITE_WIDE_LIMIT = 30; // comments across all stories per 10 minutes; stops a bot that rotates IPs

const chars = (s) => [...s].length; // count code points, like Postgres length()
// Strip control characters (keep newlines), trim, and cap blank lines at one.
const clean = (s) => String(s ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f​-‏‪-‮⁦-⁩]/g, '')
  .replace(/\n{3,}/g, '\n\n').trim();

// Returns {name, body} or an error string.
export function validateComment(input) {
  if (!input || typeof input !== 'object') return 'Bad request';
  if (input.website) return 'Bad request'; // honeypot field, hidden from people
  const name = clean(input.name).replace(/\s+/g, ' ');
  const body = clean(input.body);
  if (!name || chars(name) > NAME_MAX) return `Name must be 1–${NAME_MAX} characters`;
  if (!body || chars(body) > BODY_MAX) return `Comment must be 1–${BODY_MAX} characters`;
  if ((body.match(/https?:\/\/|www\./gi) || []).length > 2) return 'Too many links';
  return { name, body };
}

const toComment = (r) => ({ id: Number(r.id), name: r.name, body: r.body, created_at: new Date(r.created_at).toISOString(), votes: Number(r.votes) });

export async function listComments(sql, slug) {
  const rows = await sql`
    select c.id, c.name, c.body, c.created_at, count(v.voter) as votes
    from thebooleanjulian_chronicles.comments c
    left join thebooleanjulian_chronicles.comment_votes v on v.comment_id = c.id
    where c.slug = ${slug} and not c.hidden
    group by c.id order by c.created_at`;
  return rows.map(toComment);
}

export async function recentCommentCount(sql) {
  const rows = await sql`select count(*) as n from thebooleanjulian_chronicles.comments where created_at > now() - interval '10 minutes'`;
  return Number(rows[0].n);
}

export async function addComment(sql, slug, { name, body }) {
  const rows = await sql`
    insert into thebooleanjulian_chronicles.comments (slug, name, body) values (${slug}, ${name}, ${body})
    returning id, name, body, created_at, 0 as votes`;
  return toComment(rows[0]);
}

// up = true adds this voter's upvote, false removes it. Returns null when the comment is missing or hidden.
export async function setVote(sql, id, voter, up) {
  const found = await sql`select 1 from thebooleanjulian_chronicles.comments where id = ${id} and not hidden`;
  if (!found.length) return null;
  if (up) await sql`insert into thebooleanjulian_chronicles.comment_votes (comment_id, voter) values (${id}, ${voter}) on conflict do nothing`;
  else await sql`delete from thebooleanjulian_chronicles.comment_votes where comment_id = ${id} and voter = ${voter}`;
  const rows = await sql`select count(*) as n from thebooleanjulian_chronicles.comment_votes where comment_id = ${id}`;
  return Number(rows[0].n);
}

// Per-IP limits use Workers Rate Limiting bindings (in memory at Cloudflare, nothing stored). Missing binding = no limit.
async function limited(limiter, request) {
  if (!limiter) return false;
  const key = request.headers.get('CF-Connecting-IP') || 'unknown';
  const { success } = await limiter.limit({ key });
  return !success;
}

async function readJson(request) {
  if (Number(request.headers.get('Content-Length') || 0) > 16384) return null;
  try { return await request.json(); } catch { return null; }
}

export default {
  async fetch(request, env, ctx, deps = {}) {
    const { pathname } = new URL(request.url);

    const cm = /^\/api\/comments\/([^/]+)$/.exec(pathname);
    if (cm && (request.method === 'GET' || request.method === 'POST')) {
      const slug = decodeURIComponent(cm[1]);
      if (!SLUG_RE.test(slug) || slug.length > 120) return json({ detail: 'Bad slug' }, 400);
      if (!hasDb(env)) return request.method === 'GET' ? json({ comments: [], enabled: false }) : json({ detail: 'Comments not configured' }, 503);
      if (request.method === 'GET') return json({ comments: await withDb(env, ctx, (sql) => listComments(sql, slug)), enabled: true });

      if (await limited(env.COMMENT_LIMITER, request)) return json({ detail: 'Slow down: try again in a minute' }, 429);
      const input = validateComment(await readJson(request));
      if (typeof input === 'string') return json({ detail: input }, 400);
      let known;
      try { known = await publishedSlugs(deps.fetch); } catch { return json({ detail: 'Story list unavailable' }, 503); }
      if (!known.has(slug)) return json({ detail: 'Unknown story' }, 404);
      const result = await withDb(env, ctx, async (sql) => {
        if (await recentCommentCount(sql) >= SITE_WIDE_LIMIT) return null;
        return addComment(sql, slug, input);
      });
      if (!result) return json({ detail: 'Comments are busy: try again in a few minutes' }, 429);
      return json({ comment: result }, 201);
    }

    const vm = /^\/api\/comments\/(\d{1,15})\/vote$/.exec(pathname);
    if (vm && request.method === 'POST') {
      if (!hasDb(env)) return json({ detail: 'Comments not configured' }, 503);
      if (await limited(env.VOTE_LIMITER, request)) return json({ detail: 'Slow down: try again in a minute' }, 429);
      const input = await readJson(request);
      if (!input || !VOTER_RE.test(input.voter || '') || typeof input.up !== 'boolean') return json({ detail: 'Bad request' }, 400);
      const id = Number(vm[1]);
      const votes = await withDb(env, ctx, (sql) => setVote(sql, id, input.voter, input.up));
      if (votes === null) return json({ detail: 'Unknown comment' }, 404);
      return json({ id, votes, voted: input.up });
    }

    if (pathname === '/api/reads' && request.method === 'GET') {
      if (!hasDb(env)) return json({ reads: {} });
      const reads = await withDb(env, ctx, allReads);
      return json({ reads }, 200, { 'Cache-Control': 'public, max-age=60' });
    }

    const m = /^\/api\/reads\/([^/]+)$/.exec(pathname);
    if (m && request.method === 'POST') {
      const slug = decodeURIComponent(m[1]);
      if (!SLUG_RE.test(slug) || slug.length > 120) return json({ detail: 'Bad slug' }, 400);
      if (!hasDb(env)) return json({ detail: 'Counter not configured' }, 503);
      let known;
      try { known = await publishedSlugs(deps.fetch); } catch { return json({ detail: 'Story list unavailable' }, 503); }
      if (!known.has(slug)) return json({ detail: 'Unknown story' }, 404);
      const reads = await withDb(env, ctx, (sql) => addRead(sql, slug));
      return json({ slug, reads });
    }

    if (pathname === '/healthz') {
      if (!hasDb(env)) return json({ status: 'pass', db: 'not configured' });
      const db = await dbCheck(env, ctx);
      return json({ status: db === 'ok' ? 'pass' : 'fail', db }, db === 'ok' ? 200 : 503);
    }

    if (pathname.startsWith('/api/')) return json({ detail: 'Not Found' }, 404);
    return env.ASSETS.fetch(request);
  }
};
