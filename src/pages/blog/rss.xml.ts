import type { APIRoute } from "astro";
import { getDb } from "../../lib/cms/env";
import { listPublished } from "../../lib/cms/queries";
import { escapeXml } from "../../lib/cms/markdown";

export const prerender = false;

export const GET: APIRoute = async () => {
  const site = "https://spiralbrowser.com";
  const db = await getDb();
  const posts = db ? await listPublished(db) : [];
  const lastBuild = posts[0]
    ? new Date((posts[0].updated_at || posts[0].created_at).replace(" ", "T") + "Z").toUTCString()
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const link = `${site}/blog/${post.slug}`;
      const pubDate = new Date(
        (post.published_at ?? post.created_at).replace(" ", "T") + "Z",
      ).toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        ...post.tags.map((t) => `      <category>${escapeXml(t.name)}</category>`),
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Spiral Browser blog</title>
    <link>${site}/blog</link>
    <description>Measured readings from an independent browser engine, misses included.</description>
    <language>en</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${site}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
};
