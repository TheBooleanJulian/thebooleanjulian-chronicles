// Chronicles reader on Cloudflare Workers. web/ is the reader (static assets); this file only adds a read counter.
//   GET  /api/reads          → {"reads": {"<slug>": n, ...}}   (cached 60 s at the edge and in the browser)
//   POST /api/reads/<slug>   → {"slug": "<slug>", "reads": n}  (the reader sends this once per browser per story)
//   GET  /healthz            DB check
//   everything else          web/
//
// Data: schema thebooleanjulian_chronicles in the shared Supabase project (thebooleanjulian-db migration 20261221090000), reached
// through the Hyperdrive config "thebooleanjulian-chronicles-db" as role thebooleanjulian_chronicles_app (select, insert, update on story_reads only).
// Until the Hyperdrive binding is added to wrangler.jsonc, GET returns empty counts and POST returns 503, so the
// reader simply shows no counts. No secrets.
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

export default {
  async fetch(request, env, ctx, deps = {}) {
    const { pathname } = new URL(request.url);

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
