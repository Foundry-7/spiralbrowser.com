#!/usr/bin/env node
// Snapshot the engine repo's GitHub Releases into src/data/releases.json so
// /changelog prerenders from a committed file — no live API call at build
// time, no token needed for a public repo. Run locally or via the scheduled
// update-releases workflow.
import { writeFile } from "node:fs/promises";

const REPO = "Foundry-7/spiral-browser";
const OUT = new URL("../src/data/releases.json", import.meta.url);

try {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
    headers: {
      accept: "application/vnd.github+json",
      "user-agent": "spiralbrowser-site-fetch-releases",
      ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const raw = await res.json();
  const releases = raw
    .filter((r) => !r.draft)
    .map((r) => ({
      tag: r.tag_name,
      name: r.name || r.tag_name,
      published_at: r.published_at,
      url: r.html_url,
      prerelease: Boolean(r.prerelease),
      body: (r.body ?? "").slice(0, 4000),
    }));
  const payload = { fetched_at: new Date().toISOString(), source: `https://github.com/${REPO}/releases`, releases };
  await writeFile(OUT, JSON.stringify(payload, null, 2) + "\n");
  console.log(`Wrote ${releases.length} release(s) to src/data/releases.json`);
} catch (err) {
  console.error(`fetch-releases failed, keeping committed snapshot: ${err?.message ?? err}`);
  process.exitCode = 0;
}
