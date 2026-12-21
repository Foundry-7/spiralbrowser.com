import type { APIRoute } from "astro";
import { getDb } from "../../../../lib/cms/env";
import { requireEditor, sameOriginOk, json, jsonError } from "../../../../lib/cms/auth";
import { parsePostInput } from "../../../../lib/cms/validate";
import { getById, slugTaken, savePost, deletePost } from "../../../../lib/cms/queries";

export const prerender = false;

function parseId(params: Record<string, string | undefined>): number | null {
  const id = Number(params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export const GET: APIRoute = async ({ request, params }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  const db = await getDb();
  if (!db) return jsonError("Blog database is not bound", 503);
  const id = parseId(params);
  if (id === null) return jsonError("Bad post id");
  const post = await getById(db, id);
  if (!post) return jsonError("Post not found", 404);
  return json({ post });
};

export const PUT: APIRoute = async ({ request, params }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  if (!sameOriginOk(request)) return jsonError("Cross-origin writes are not allowed", 403);
  const db = await getDb();
  if (!db) return jsonError("Blog database is not bound", 503);
  const id = parseId(params);
  if (id === null) return jsonError("Bad post id");

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON");
  }
  const parsed = parsePostInput(body);
  if (!parsed.ok) return jsonError(parsed.error);
  const existing = await getById(db, id);
  if (!existing) return jsonError("Post not found", 404);
  if (await slugTaken(db, parsed.input.slug, id)) {
    return jsonError(`Slug “${parsed.input.slug}” is already in use`, 409);
  }
  const post = await savePost(db, parsed.input, gate.email, id);
  return json({ post });
};

export const DELETE: APIRoute = async ({ request, params }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  if (!sameOriginOk(request)) return jsonError("Cross-origin writes are not allowed", 403);
  const db = await getDb();
  if (!db) return jsonError("Blog database is not bound", 503);
  const id = parseId(params);
  if (id === null) return jsonError("Bad post id");
  await deletePost(db, id);
  return json({ deleted: id });
};
