import type { APIRoute } from "astro";
import { getDb } from "../../lib/cms/env";
import { searchPublished } from "../../lib/cms/queries";
import { json } from "../../lib/cms/auth";

export const prerender = false;

// Blog search over D1 FTS5. Static pages (docs, changelog, home) are indexed
// by Pagefind at build time and searched client-side on /search.
export const GET: APIRoute = async ({ request }) => {
  const q = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) return json({ results: [] });
  const db = await getDb();
  if (!db) return json({ results: [] });
  const posts = await searchPublished(db, q);
  return json({
    results: posts.map((p) => ({
      title: p.title,
      url: `/blog/${p.slug}`,
      excerpt: p.excerpt,
      date: p.published_at ?? p.created_at,
    })),
  });
};
