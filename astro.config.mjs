import { defineConfig } from "astro/config";

// Static output. Deployed to Cloudflare Pages from this repo
// (see README.md "Deploy").
export default defineConfig({
  output: "static",
  site: "https://spiralbrowser.com",
});
