import type { APIRoute } from "astro";
import { requireEditor, sameOriginOk, json, jsonError } from "../../../lib/cms/auth";
import { renderMarkdown } from "../../../lib/cms/markdown";

export const prerender = false;

// Sanitized HTML preview for the editor. Same render path as published
// posts, so what you preview is what readers get.
export const POST: APIRoute = async ({ request }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  if (!sameOriginOk(request)) return jsonError("Cross-origin calls are not allowed", 403);
  let body: { body_md?: unknown };
  try {
    body = (await request.json()) as { body_md?: unknown };
  } catch {
    return jsonError("Invalid JSON");
  }
  const md = typeof body.body_md === "string" ? body.body_md.slice(0, 200_000) : "";
  return json({ html: await renderMarkdown(md) });
};
