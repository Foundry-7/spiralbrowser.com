import type { APIRoute } from "astro";
import { getDb, getMedia } from "../../../lib/cms/env";
import { requireEditor, sameOriginOk, json, jsonError } from "../../../lib/cms/auth";
import { slugify } from "../../../lib/cms/markdown";

export const prerender = false;

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_PREFIXES = ["image/", "video/"];

// Multipart upload: file + optional alt text. Stored in R2 under an
// unguessable key, metadata recorded in D1, served publicly at /media/<key>.
export const POST: APIRoute = async ({ request }) => {
  const gate = await requireEditor(request);
  if (!gate.ok) return gate.response;
  if (!sameOriginOk(request)) return jsonError("Cross-origin writes are not allowed", 403);
  const media = await getMedia();
  const db = await getDb();
  if (!media || !db) return jsonError("Media storage is not bound", 503);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonError("Expected multipart form data");
  }
  const file = form.get("file");
  if (!(file instanceof File)) return jsonError("A file upload is required");
  if (file.size === 0 || file.size > MAX_BYTES) return jsonError("File must be between 1 byte and 10 MB");
  if (!ALLOWED_PREFIXES.some((p) => file.type.startsWith(p))) {
    return jsonError("Only image and video uploads are allowed");
  }
  const alt = typeof form.get("alt") === "string" ? (form.get("alt") as string).slice(0, 300) : "";

  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "file";
  const ext = (file.name.split(".").pop() ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const key = `uploads/${crypto.randomUUID().slice(0, 8)}-${base}${ext ? `.${ext}` : ""}`;
  const buffer = await file.arrayBuffer();
  await media.put(key, buffer, {
    httpMetadata: { contentType: file.type, cacheControl: "public, max-age=31536000, immutable" },
  });
  await db
    .prepare(
      "INSERT INTO media (key, filename, mime, size, alt_text, uploaded_by) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(key, file.name.slice(0, 200), file.type, file.size, alt, gate.email)
    .run();

  return json({ key, url: `/media/${key.split("/").map(encodeURIComponent).join("/")}` }, 201);
};
