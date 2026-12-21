import { slugify } from "./markdown";
import type { PostInput, PostStatus } from "./types";

export type ParseResult = { ok: true; input: PostInput } | { ok: false; error: string };

function str(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function parsePostInput(body: unknown): ParseResult {
  if (!body || typeof body !== "object") return { ok: false, error: "JSON body required" };
  const b = body as Record<string, unknown>;

  const title = str(b.title).trim().slice(0, 200);
  if (!title) return { ok: false, error: "Title is required" };

  const slug = slugify(str(b.slug).trim() || title);
  if (!slug) return { ok: false, error: "A slug could not be derived from the title" };

  const statusRaw = str(b.status).trim();
  const status: PostStatus =
    statusRaw === "published" || statusRaw === "archived" ? statusRaw : "draft";

  const tagsRaw: string[] = Array.isArray(b.tags)
    ? b.tags.filter((t): t is string => typeof t === "string")
    : str(b.tags).split(",");
  const tags = [...new Set(tagsRaw.map((t) => t.trim()).filter(Boolean))].slice(0, 12);

  const cover = str(b.cover_key).trim();

  return {
    ok: true,
    input: {
      slug,
      title,
      excerpt: str(b.excerpt).trim().slice(0, 400),
      body_md: str(b.body_md).slice(0, 200_000),
      status,
      author_name: str(b.author_name).trim().slice(0, 120),
      author_email: str(b.author_email).trim().slice(0, 200),
      cover_key: cover ? cover : null,
      tags,
    },
  };
}
