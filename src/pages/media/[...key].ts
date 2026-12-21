import type { APIRoute } from "astro";
import { getDb, getMedia } from "../../lib/cms/env";

export const prerender = false;

const EXT_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
};

// Public read path for R2 media. Keys are minted by the admin upload route
// (uploads/<uuid>-<name>) and are effectively unguessable; row metadata
// supplies the content type, falling back to the extension map.
export const GET: APIRoute = async ({ params }) => {
  const key = (params.key ?? "").trim();
  if (!key || key.includes("..")) {
    return new Response("Not found", { status: 404 });
  }
  const media = await getMedia();
  if (!media) return new Response("Media storage is not bound", { status: 503 });

  const obj = await media.get(key);
  if (!obj) return new Response("Not found", { status: 404 });

  let mime = EXT_MIME[key.split(".").pop()?.toLowerCase() ?? ""] ?? "application/octet-stream";
  const db = await getDb();
  if (db) {
    try {
      const row = await db
        .prepare("SELECT mime FROM media WHERE key = ?")
        .bind(key)
        .first<{ mime: string }>();
      if (row?.mime) mime = row.mime;
    } catch {
      // Extension fallback above stands.
    }
  }

  const buffer = await obj.arrayBuffer();
  return new Response(buffer, {
    headers: {
      "content-type": mime,
      "content-length": String(buffer.byteLength),
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
      ...(obj.httpEtag ? { etag: obj.httpEtag } : {}),
    },
  });
};
