// node --test   Comments + upvotes. The validation and binding checks need nothing. The SQL tests run against a real
// Postgres when TEST_DATABASE_URL is set (connect as thebooleanjulian_chronicles_app after applying both
// thebooleanjulian-db chronicles migrations to a scratch database); otherwise they are skipped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import postgres from 'postgres';
import worker, { validateComment } from './worker.js';

const NAME_MAX = 40;
const BODY_MAX = 2000;

const INDEX = { stories: [{ slug: 'the-echo' }, { slug: 'try-again' }] };
const fakeFetch = async () => new Response(JSON.stringify(INDEX));
const ASSETS = { fetch: async () => new Response('reader') };
const call = (env, path, init, deps = { fetch: fakeFetch }) =>
  worker.fetch(new Request('https://chronicles.thebooleanjulian.dev' + path, init), env, { waitUntil() {} }, deps);
const post = (body, ip = '203.0.113.1') => ({
  method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip }, body: JSON.stringify(body)
});
const VOTER_A = 'a'.repeat(32);
const VOTER_B = 'b'.repeat(32);

test('validateComment trims, strips control characters and enforces limits', () => {
  assert.deepEqual(validateComment({ name: '  Ah   Boy ', body: '\u0000 nice\r\n\r\n\r\n\r\nstory ‮' }), { name: 'Ah Boy', body: 'nice\n\nstory' });
  assert.equal(typeof validateComment({ name: '', body: 'x' }), 'string');
  assert.equal(typeof validateComment({ name: 'x', body: '   ' }), 'string');
  assert.equal(typeof validateComment({ name: 'x'.repeat(NAME_MAX + 1), body: 'x' }), 'string');
  assert.equal(typeof validateComment({ name: 'x', body: 'x'.repeat(BODY_MAX + 1) }), 'string');
  assert.equal(typeof validateComment({ name: 'x', body: '😀'.repeat(BODY_MAX) }), 'object'); // code points, not UTF-16 units
  assert.equal(typeof validateComment({ name: 'x', body: 'hi', website: 'spam.example' }), 'string'); // honeypot
  assert.equal(typeof validateComment({ name: 'x', body: 'http://a http://b www.c' }), 'string');
  assert.equal(typeof validateComment(null), 'string');
});

test('without a database the reader gets no comment box and posting is 503', async () => {
  const env = { ASSETS };
  assert.deepEqual(await (await call(env, '/api/comments/the-echo')).json(), { comments: [], enabled: false });
  assert.equal((await call(env, '/api/comments/the-echo', post({ name: 'a', body: 'b' }))).status, 503);
  assert.equal((await call(env, '/api/comments/1/vote', post({ voter: VOTER_A, up: true }))).status, 503);
});

test('rate limiter bindings turn requests away before any DB work', async () => {
  const sql = () => { throw new Error('DB should not be touched'); };
  const no = { limit: async () => ({ success: false }) };
  const env = { ASSETS, SQL: sql, COMMENT_LIMITER: no, VOTE_LIMITER: no };
  assert.equal((await call(env, '/api/comments/the-echo', post({ name: 'a', body: 'b' }))).status, 429);
  assert.equal((await call(env, '/api/comments/1/vote', post({ voter: VOTER_A, up: true }))).status, 429);
});

test('bad input is rejected before any DB work', async () => {
  const env = { ASSETS, SQL: () => { throw new Error('DB should not be touched'); } };
  assert.equal((await call(env, '/api/comments/DROP%20TABLE', post({ name: 'a', body: 'b' }))).status, 400);
  assert.equal((await call(env, '/api/comments/the-echo', post({ name: '', body: 'b' }))).status, 400);
  assert.equal((await call(env, '/api/comments/the-echo', { method: 'POST', body: 'not json' })).status, 400);
  assert.equal((await call(env, '/api/comments/1/vote', post({ voter: 'nope', up: true }))).status, 400);
  assert.equal((await call(env, '/api/comments/1/vote', post({ voter: VOTER_A, up: 'yes' }))).status, 400);
  assert.equal((await call(env, '/api/comments/1/vote', { method: 'GET' })).status, 404);
});

const DB = process.env.TEST_DATABASE_URL;
test('comments and upvotes against Postgres', { skip: !DB && 'TEST_DATABASE_URL not set' }, async (t) => {
  const sql = postgres(DB, { max: 1, onnotice: () => {} });
  t.after(() => sql.end());
  const env = { ASSETS, SQL: sql };

  // unpublished story: 404, nothing stored
  assert.equal((await call(env, '/api/comments/not-a-story', post({ name: 'a', body: 'b' }))).status, 404);

  const r1 = await call(env, '/api/comments/the-echo', post({ name: 'Mei fan', body: 'Por Por <b>stole</b> it.' }));
  assert.equal(r1.status, 201);
  const c1 = (await r1.json()).comment;
  assert.equal(c1.votes, 0);
  const c2 = (await (await call(env, '/api/comments/the-echo', post({ name: 'anon', body: 'second' }))).json()).comment;
  await call(env, '/api/comments/try-again', post({ name: 'anon', body: 'other story' }));

  let list = (await (await call(env, '/api/comments/the-echo')).json());
  assert.equal(list.enabled, true);
  const mine = (cs) => cs.filter((c) => c.id === c1.id || c.id === c2.id); // the database may hold rows from earlier runs
  assert.deepEqual(mine(list.comments).map((c) => c.body), ['Por Por <b>stole</b> it.', 'second']); // stored as typed; the reader escapes
  assert.ok(!list.comments.some((c) => c.body === 'other story')); // scoped to the slug

  // votes: idempotent per voter, removable, counted per comment
  assert.deepEqual(await (await call(env, `/api/comments/${c2.id}/vote`, post({ voter: VOTER_A, up: true }))).json(), { id: c2.id, votes: 1, voted: true });
  assert.equal((await (await call(env, `/api/comments/${c2.id}/vote`, post({ voter: VOTER_A, up: true }))).json()).votes, 1);
  assert.equal((await (await call(env, `/api/comments/${c2.id}/vote`, post({ voter: VOTER_B, up: true }))).json()).votes, 2);
  assert.equal((await (await call(env, `/api/comments/${c2.id}/vote`, post({ voter: VOTER_A, up: false }))).json()).votes, 1);
  assert.equal((await call(env, '/api/comments/999999/vote', post({ voter: VOTER_A, up: true }))).status, 404);

  list = (await (await call(env, '/api/comments/the-echo')).json()).comments;
  assert.deepEqual(mine(list).map((c) => [c.id, c.votes]), [[c1.id, 0], [c2.id, 1]]);
});
