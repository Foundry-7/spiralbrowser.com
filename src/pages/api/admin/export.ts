import type { APIRoute } from "astro";
import { getDb } from "../../../lib/cms/env";
import { requireEditor, jsonError } from "../../../lib/cms/auth";
import { listAllForAdmin, listMedia } from "../../../lib/cms/queries";

export const prerender = false;

// Full-fidelity export (Markdown bodies included) — the exit strategy from
// this custom CMS. Download and keep with the site's backups.
export const GET: APIRoute = async ({ request }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  const db = await getDb();
  if (!db) return jsonError("Blog database is not bound", 503);
  const [posts, media] = await Promise.all([listAllForAdmin(db), listMedia(db)]);
  const payload = JSON.stringify({ exported_at: new Date().toISOString(), exported_by: gate.email, posts, media }, null, 2);
  return new Response(payload, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="spiral-blog-export-${new Date().toISOString().slice(0, 10)}.json"`,
      "cache-control": "no-store",
    },
  });
};
