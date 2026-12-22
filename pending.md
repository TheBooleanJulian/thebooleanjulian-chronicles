# Pending: turn on read counts and comments

Both features ship switched off: until `wrangler.jsonc` has a Hyperdrive binding, the reader shows no counts and no comment box.

## 1. Database (thebooleanjulian-db, on your machine) — done 2026-12-22

Both migrations applied; Hyperdrive `thebooleanjulian-chronicles-db` = `185f87b0eeef42ee9dd846e417574f73`.

Needs the Supabase admin env file (the one with `SUPABASE_DB_URL`) and `wrangler login` on the Cloudflare account that holds `thebooleanjulian.dev`.

```bash
git clone https://github.com/TheBooleanJulian/thebooleanjulian-db.git   # outside Google Drive
cd thebooleanjulian-db && git checkout dev && npm install
# apply ONLY the two chronicles migrations (other migrations on dev wait for their own cutovers)
node scripts/apply.mjs <supabase.env> --dry-run --only 20261221090000
node scripts/apply.mjs <supabase.env> --only 20261221090000
node scripts/apply.mjs <supabase.env> --only 20261222090000
# give the app role a password and create Hyperdrive "thebooleanjulian-chronicles-db"; prints only the id
node scripts/provision.mjs <supabase.env> thebooleanjulian_chronicles <secrets out dir>
```

Then promote thebooleanjulian-db `dev → main` when convenient (records that the migrations are applied).

## 2. This repo

- [x] Feature branch: uncomment the `hyperdrive` line in `wrangler.jsonc` with the printed id → PR into `dev`.
- [ ] PR `dev → main`. Workers Builds deploys (now runs `npm install` for bot-core).
- [ ] Check `https://chronicles.thebooleanjulian.dev/healthz` → `"db":"ok"`; open a story: comment box appears, cards show "N reads" after the first visits.

## Moderating

Supabase table editor → schema `thebooleanjulian_chronicles` → `comments` → set `hidden` to true. The comment disappears within a request; its votes stay but are no longer shown.
