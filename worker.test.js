// node --test   worker.js with a fake tagged-template SQL client (env.SQL, as thebooleanjulian-bot-core/db allows).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { allReads, addRead } from './worker.js';

function fakeSql(counts) {
  const calls = [];
  const sql = async (strings, ...values) => {
    const text = strings.join('?').trim();
    calls.push(text);
    if (text.startsWith('insert')) { counts[values[0]] = (counts[values[0]] || 0) + 1; return [{ reads: counts[values[0]] }]; }
    if (text.startsWith('select 1')) return [{ '?column?': 1 }];
    return Object.entries(counts).map(([slug, reads]) => ({ slug, reads: String(reads) }));
  };
  sql.calls = calls;
  return sql;
}

const INDEX = { stories: [{ slug: 'the-echo' }, { slug: 'try-again' }] };
const fakeFetch = async () => new Response(JSON.stringify(INDEX));
const ENV = (counts = {}) => ({ SQL: fakeSql(counts), ASSETS: { fetch: async () => new Response('reader') } });
const call = (env, path, init, deps = { fetch: fakeFetch }) =>
  worker.fetch(new Request('https://chronicles.thebooleanjulian.dev' + path, init), env, { waitUntil() {} }, deps);

test('POST counts a published story and returns the new total', async () => {
  const counts = {};
  const env = ENV(counts);
  assert.deepEqual(await (await call(env, '/api/reads/the-echo', { method: 'POST' })).json(), { slug: 'the-echo', reads: 1 });
  assert.deepEqual(await (await call(env, '/api/reads/the-echo', { method: 'POST' })).json(), { slug: 'the-echo', reads: 2 });
  assert.deepEqual(counts, { 'the-echo': 2 });
});

test('POST rejects unpublished and malformed slugs without touching the DB', async () => {
  const counts = {};
  const env = ENV(counts);
  assert.equal((await call(env, '/api/reads/not-a-story', { method: 'POST' })).status, 404);
  assert.equal((await call(env, '/api/reads/DROP%20TABLE', { method: 'POST' })).status, 400);
  assert.equal((await call(env, '/api/reads/' + 'a'.repeat(121), { method: 'POST' })).status, 400);
  assert.deepEqual(counts, {});
});

test('POST is 503 when the story list cannot be fetched', async () => {
  const res = await call(ENV(), '/api/reads/the-echo', { method: 'POST' }, { fetch: async () => new Response('', { status: 500 }) });
  assert.equal(res.status, 503);
});

test('GET returns every count as numbers, cached briefly', async () => {
  const res = await call(ENV({ 'the-echo': 3, 'try-again': 5 }), '/api/reads');
  assert.deepEqual(await res.json(), { reads: { 'the-echo': 3, 'try-again': 5 } });
  assert.equal(res.headers.get('Cache-Control'), 'public, max-age=60');
});

test('without a database binding the reader still works and shows no counts', async () => {
  const env = { ASSETS: { fetch: async () => new Response('reader') } };
  assert.deepEqual(await (await call(env, '/api/reads')).json(), { reads: {} });
  assert.equal((await call(env, '/api/reads/the-echo', { method: 'POST' })).status, 503);
  assert.deepEqual(await (await call(env, '/healthz')).json(), { status: 'pass', db: 'not configured' });
  assert.equal(await (await call(env, '/')).text(), 'reader');
});

test('queries are scoped to the thebooleanjulian_chronicles schema', async () => {
  const sql = fakeSql({});
  await allReads(sql);
  await addRead(sql, 'the-echo');
  assert.ok(sql.calls.every((t) => t.includes('thebooleanjulian_chronicles.story_reads')));
});

test('unknown API paths 404; everything else is the reader', async () => {
  assert.equal((await call(ENV(), '/api/nope')).status, 404);
  assert.equal(await (await call(ENV(), '/#/the-echo')).text(), 'reader');
});
