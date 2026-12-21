import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";

// Default-static output on Cloudflare Workers (see cloudflare.config.ts):
// public pages prerender at build time; blog/admin/API routes opt out with
// `export const prerender = false` and render on demand from D1/R2.
export default defineConfig({
  output: "static",
  site: "https://spiralbrowser.com",
  // No Astro sessions or runtime image service: the site uses neither, and
  // disabling them avoids auto-provisioning KV/Images bindings at deploy.
  session: false,
  adapter: cloudflare({ imageService: "compile" }),
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      // Light, ink-on-paper highlighting: code sits on white plates (DESIGN.md),
      // never a dark terminal costume.
      theme: "github-light",
    },
  },
});
