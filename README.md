# spiralbrowser.com — Spiral marketing site

The marketing site for [Spiral Browser](https://github.com/Foundry-7/spiral-browser):
an independent browser engine written from scratch in safe Rust. This repo is
the public face — positioning, measured proof, and build instructions. The
engine itself lives in the `spiral-browser` repo; every number on this site
links to its receipt there.

## Develop

```bash
npm install
cp .dev.vars.example .dev.vars   # local CMS identity (gitignored)
npm run dev        # local dev server (workerd runtime, local D1/R2 state)
npm run build      # production build + Pagefind search index
npm run preview    # preview the production build locally
npx astro check    # type-check
npm run releases   # refresh src/data/releases.json from GitHub Releases
```

The homepage, `/docs`, `/changelog` and `/search` are prerendered at build
time. The blog, `/admin` and the API routes render on demand
(`export const prerender = false`) from Cloudflare D1/R2 bindings declared
in `cloudflare.config.ts`.

### Local blog database

`npm run dev` creates local D1 state under `.cloudflare/state/`. Apply the
migrations to it once (stop the dev server first):

```bash
npx astro dev stop
python3 - <<'PY'
import sqlite3, glob
db = sorted(glob.glob('.cloudflare/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite'))[0]
con = sqlite3.connect(db)
for f in ['migrations/0001_blog.sql', 'migrations/0002_seed_posts.sql', 'migrations/0003_fts_triggers.sql']:
    con.executescript(open(f).read())
con.commit(); con.close()
PY
npm run dev        # /admin works locally as dev@local (or ADMIN_DEV_EMAIL)
```

Without any of this the public pages still render; `/blog` shows a
"database not bound" note and `/api/health` reports `"db": false`.

## Blog backend (Cloudflare D1 + R2 + Access)

- **Posts/tags/media metadata:** D1 database bound as `DB`
  (`spiral-blog`), schema in `migrations/`. Bodies are stored as Markdown
  and rendered + sanitized on read (`src/lib/cms/markdown.ts`).
- **Media files:** R2 bucket bound as `MEDIA` (`spiral-media`), served
  publicly at `/media/<key>`; uploads are image/video only, ≤ 10 MB.
- **Auth:** a Cloudflare Access application gates `/admin/*` and
  `/api/admin/*`. Code re-checks the `Cf-Access-Authenticated-User-Email`
  header; there are no passwords or sessions in the app. In local dev the
  gate passes as `dev@local` / `ADMIN_DEV_EMAIL`.
- **Search:** Pagefind indexes the static build at `npm run build`; blog
  posts are searched server-side via D1 FTS5 (`/api/search`).
- **Exit strategy:** `/admin` → "Export everything (JSON)" downloads every
  post with its Markdown body. Scheduled `wrangler`-equivalent D1 exports
  to R2 are a recommended follow-up once real posts accumulate.

One-time Cloudflare setup:

1. Create the D1 database and R2 bucket (names above), or let the first
   `cf deploy` auto-provision from `cloudflare.config.ts`, then pin the
   returned IDs in the config if you prefer explicit refs.
2. Apply migrations to the **remote** database by its ID:
   `npx cf d1 migrations apply <database-id> --dir migrations`
   (get the ID from `cf d1 list` / the dashboard; names are not accepted).
3. Access → Applications → create **one** self-hosted app with two
   **path-scoped destinations** (`spiralbrowser.com/admin` and
   `spiralbrowser.com/api/admin`, one "Allow editors" email policy).
   Both paths must live in the *same* app: separate apps have different
   audiences, so the login from `/admin` does not cover the editor's
   `/api/admin` fetches and saves fail in-browser with a Load Failed /
   Failed-to-fetch error. Note: the legacy `domain` + `path` body fields
   are ignored by the current Access API — a domain-only app gates the
   *whole* site. Use `destinations: [{type: "public", uri:
   "spiralbrowser.com/admin"}, {type: "public", uri:
   "spiralbrowser.com/api/admin"}]`. Created 2026-12-21.
4. Attach the custom domain (`spiralbrowser.com`, www → apex redirect) to
   the Worker. Remove any stale proxied A records pointing at the old
   GitHub Pages origin first — they currently return Cloudflare 522.

## Deploy (Cloudflare Workers)

The domain `spiralbrowser.com` is on Cloudflare DNS (registrar: Spaceship).
Deployment is a Workers build connected to this repo
(`Foundry-7/spiralbrowser.com`, production branch `main`):

- Build command: `npm run build` (Astro build, then Pagefind indexing of
  `.cloudflare/output/v1/workers/default/assets`).
- Deploy command: `npx cf deploy --prebuilt` — `--prebuilt` deploys the
  already-built output (including the Pagefind index) instead of running
  a second, Pagefind-less build. Plain `cf deploy` rebuilds via Astro
  only and ships without `/pagefind/`.

Note: `@astrojs/cloudflare` v15+ targets Workers, not Pages — there is no
Pages deploy of this adapter generation. The old `spiralbrowser-com`
Pages project still exists but its custom domains were removed on
2026-12-21 (they intercepted apex traffic ahead of the Worker); delete
the project or disable its deployments to avoid confusion. Production
DNS (apex + www) is managed by the Worker's `domains` in
`cloudflare.config.ts`; D1 `spiral-blog`
(`a85a485a-df97-448e-bbb2-81cde2277361`) and R2 `spiral-media` were
created 2026-12-21 with migrations 0001–0003 applied remotely.

## Licence

MPL-2.0, matching the engine repo. See `LICENSE`.

Product truth for everything on this site lives in `PRODUCT.md`; the visual
system is documented in `DESIGN.md`. Both are maintained alongside the copy —
measured claims on the site must carry their harness, denominator, and date.
