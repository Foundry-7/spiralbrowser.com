import type { APIRoute } from "astro";
import { getDb } from "../lib/cms/env";
import { listPublished, listAllTags } from "../lib/cms/queries";
import { getDocs, docHref } from "../lib/docs";
import { escapeXml } from "../lib/cms/markdown";

export const prerender = false;

const STATIC_PATHS = ["/", "/blog", "/docs", "/faq", "/changelog", "/search"];

export const GET: APIRoute = async () => {
  const site = "https://spiralbrowser.com";
  const urls: { loc: string; lastmod?: string }[] = STATIC_PATHS.map((loc) => ({ loc }));

  try {
    const docs = await getDocs();
    for (const doc of docs) {
      urls.push({ loc: docHref(doc), lastmod: doc.data.verified.toISOString() });
    }
  } catch {
    // Docs collection unavailable in this runtime; static paths still ship.
  }

  const db = await getDb();
  if (db) {
    const posts = await listPublished(db);
    for (const post of posts) {
      urls.push({
        loc: `/blog/${post.slug}`,
        lastmod: (post.updated_at || post.published_at || post.created_at).replace(" ", "T") + "Z",
      });
    }
    const tags = await listAllTags(db);
    for (const tag of tags) urls.push({ loc: `/blog/tag/${tag.slug}` });
  }

  const body = urls
    .map(
      (u) =>
        `  <url><loc>${escapeXml(site + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
};
