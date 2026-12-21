import { bindings, defineConfig } from "cf/config";

// Cloudflare Workers target for @astrojs/cloudflare v15+ (Astro 7).
// Bindings are auto-provisioned on first deploy when only a name is given;
// pin `id` values here once the databases exist, if you prefer explicit refs.
// Local development uses disposable local D1/R2 state (see README.md).
export default defineConfig({
  worker: {
    name: "spiralbrowser-site",
    compatibilityDate: "2026-09-23",
    // Production custom domains, applied on deploy. www serves the same
    // Worker for now; the canonical host is the apex (see BaseLayout).
    domains: ["spiralbrowser.com", "www.spiralbrowser.com"],
    env: {
      DB: bindings.d1({ name: "spiral-blog", id: "a85a485a-df97-448e-bbb2-81cde2277361" }),
      MEDIA: bindings.r2({ name: "spiral-media" }),
    },
  },
});
