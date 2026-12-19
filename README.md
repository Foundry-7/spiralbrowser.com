# spiralbrowser.com — Spiral marketing site

The marketing site for [Spiral Browser](https://github.com/Foundry-7/spiral-browser):
an independent browser engine written from scratch in safe Rust. This repo is
the public face — positioning, measured proof, and build instructions. The
engine itself lives in the `spiral-browser` repo; every number on this site
links to its receipt there.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # static output to dist/
npm run preview    # preview the production build
npx astro check    # type-check
```

## Deploy (Cloudflare Pages)

The domain `spiralbrowser.com` is on Cloudflare DNS (registrar: Spaceship).
Deployment is Cloudflare Pages connected to this repo:

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git →
   `Foundry-7/spiralbrowser.com`, production branch `main`.
2. Build settings: framework preset **Astro**, build command `npm run build`,
   output directory `dist`.
3. Custom domains: attach `spiralbrowser.com` (apex) and `www.spiralbrowser.com`
   (redirect www → apex). Remove any stale proxied A records pointing at the
   old GitHub Pages origin first — they currently return Cloudflare 522.

No secrets are needed: the build is fully static.

## Licence

MPL-2.0, matching the engine repo. See `LICENSE`.

Product truth for everything on this site lives in `PRODUCT.md`; the visual
system is documented in `DESIGN.md`. Both are maintained alongside the copy —
measured claims on the site must carry their harness, denominator, and date.
