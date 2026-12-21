import type { APIRoute } from "astro";
import { getDb } from "../../../lib/cms/env";
import { requireEditor, sameOriginOk, json, jsonError } from "../../../lib/cms/auth";
import { parsePostInput } from "../../../lib/cms/validate";
import { listAllForAdmin, slugTaken, savePost } from "../../../lib/cms/queries";

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  const db = await getDb();
  if (!db) return jsonError("Blog database is not bound", 503);
  return json({ posts: await listAllForAdmin(db) });
};

export const POST: APIRoute = async ({ request }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  if (!sameOriginOk(request)) return jsonError("Cross-origin writes are not allowed", 403);
  const db = await getDb();
  if (!db) return jsonError("Blog database is not bound", 503);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON");
  }
  const parsed = parsePostInput(body);
  if (!parsed.ok) return jsonError(parsed.error);
  if (await slugTaken(db, parsed.input.slug, null)) {
    return jsonError(`Slug “${parsed.input.slug}” is already in use`, 409);
  }
  const post = await savePost(db, parsed.input, gate.email, null);
  return json({ post }, 201);
};
