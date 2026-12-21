import type { D1Like, MediaRow, Post, PostInput, PostRow, TagRef } from "./types";
import { slugify } from "./markdown";

const POST_COLUMNS =
  "id, slug, title, excerpt, body_md, status, author_name, author_email, cover_key, published_at, created_at, updated_at, created_by, updated_by";

async function attachTags(db: D1Like, rows: PostRow[]): Promise<Post[]> {
  if (rows.length === 0) return [];
  const { results } = await db
    .prepare(
      `SELECT pt.post_id AS post_id, t.name AS name, t.slug AS slug
       FROM post_tags pt JOIN tags t ON t.id = pt.tag_id
       ORDER BY t.name ASC`,
    )
    .all<{ post_id: number; name: string; slug: string }>();
  const byPost = new Map<number, TagRef[]>();
  for (const r of results) {
    const list = byPost.get(r.post_id) ?? [];
    list.push({ name: r.name, slug: r.slug });
    byPost.set(r.post_id, list);
  }
  return rows.map((row) => ({ ...row, tags: byPost.get(row.id) ?? [] }));
}

export async function listPublished(db: D1Like): Promise<Post[]> {
  const { results } = await db
    .prepare(
      `SELECT ${POST_COLUMNS} FROM posts
       WHERE status = 'published'
       ORDER BY COALESCE(published_at, created_at) DESC`,
    )
    .all<PostRow>();
  return attachTags(db, results);
}

export async function listPublishedByTag(db: D1Like, tagSlug: string): Promise<Post[]> {
  const { results } = await db
    .prepare(
      `SELECT p.${POST_COLUMNS.split(", ").join(", p.")} FROM posts p
       JOIN post_tags pt ON pt.post_id = p.id
       JOIN tags t ON t.id = pt.tag_id
       WHERE p.status = 'published' AND t.slug = ?
       ORDER BY COALESCE(p.published_at, p.created_at) DESC`,
    )
    .bind(tagSlug)
    .all<PostRow>();
  return attachTags(db, results);
}

export async function getPublishedBySlug(db: D1Like, slug: string): Promise<Post | null> {
  const row = await db
    .prepare(`SELECT ${POST_COLUMNS} FROM posts WHERE slug = ? AND status = 'published'`)
    .bind(slug)
    .first<PostRow>();
  if (!row) return null;
  const [post] = await attachTags(db, [row]);
  return post;
}

export async function listAllTags(db: D1Like): Promise<TagRef[]> {
  const { results } = await db
    .prepare(
      `SELECT t.slug AS slug, t.name AS name FROM tags t
       WHERE EXISTS (SELECT 1 FROM post_tags pt JOIN posts p ON p.id = pt.post_id
                     WHERE pt.tag_id = t.id AND p.status = 'published')
       ORDER BY t.name ASC`,
    )
    .all<TagRef>();
  return results;
}

export async function searchPublished(db: D1Like, query: string): Promise<Post[]> {
  const terms = query
    .split(/\s+/)
    .map((t) => t.replace(/"/g, "").trim())
    .filter((t) => t.length > 1)
    .map((t) => `"${t}"`);
  if (terms.length === 0) return [];
  try {
    const { results } = await db
      .prepare(
        `SELECT p.${POST_COLUMNS.split(", ").join(", p.")} FROM posts p
         JOIN posts_fts fts ON fts.post_id = p.id
         WHERE posts_fts MATCH ? AND p.status = 'published'
         ORDER BY rank
         LIMIT 20`,
      )
      .bind(terms.join(" OR "))
      .all<PostRow>();
    return attachTags(db, results);
  } catch {
    return [];
  }
}

// --- Admin ------------------------------------------------------------------

export async function listAllForAdmin(db: D1Like): Promise<Post[]> {
  const { results } = await db
    .prepare(`SELECT ${POST_COLUMNS} FROM posts ORDER BY updated_at DESC`)
    .all<PostRow>();
  return attachTags(db, results);
}

export async function getById(db: D1Like, id: number): Promise<Post | null> {
  const row = await db
    .prepare(`SELECT ${POST_COLUMNS} FROM posts WHERE id = ?`)
    .bind(id)
    .first<PostRow>();
  if (!row) return null;
  const [post] = await attachTags(db, [row]);
  return post;
}

async function syncFts(db: D1Like, post: PostRow): Promise<void> {
  await db.prepare("DELETE FROM posts_fts WHERE post_id = ?").bind(post.id).run();
  if (post.status === "published") {
    await db
      .prepare("INSERT INTO posts_fts (title, excerpt, body_md, post_id) VALUES (?, ?, ?, ?)")
      .bind(post.title, post.excerpt, post.body_md, post.id)
      .run();
  }
}

async function ensureTagIds(db: D1Like, names: string[]): Promise<number[]> {
  const ids: number[] = [];
  for (const raw of names) {
    const name = raw.trim();
    const slug = slugify(name);
    if (!name || !slug) continue;
    await db
      .prepare("INSERT INTO tags (name, slug) VALUES (?, ?) ON CONFLICT(slug) DO NOTHING")
      .bind(name, slug)
      .run();
    const row = await db.prepare("SELECT id FROM tags WHERE slug = ?").bind(slug).first<{ id: number }>();
    if (row) ids.push(row.id);
  }
  return ids;
}

/** Create (id null) or update a post, replace its tags, and re-sync search. */
export async function savePost(
  db: D1Like,
  input: PostInput,
  editorEmail: string,
  existingId: number | null,
): Promise<Post> {
  const now = new Date().toISOString();
  let id = existingId;

  if (id === null) {
    const res = await db
      .prepare(
        `INSERT INTO posts (slug, title, excerpt, body_md, status, author_name, author_email,
                            cover_key, published_at, created_by, updated_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        input.slug,
        input.title,
        input.excerpt,
        input.body_md,
        input.status,
        input.author_name,
        input.author_email,
        input.cover_key,
        input.status === "published" ? now : null,
        editorEmail,
        editorEmail,
      )
      .run();
    id = Number(res.meta?.last_row_id ?? 0);
    if (!id) throw new Error("Insert did not return an id");
  } else {
    const existing = await db
      .prepare("SELECT published_at FROM posts WHERE id = ?")
      .bind(id)
      .first<{ published_at: string | null }>();
    const publishedAt =
      existing?.published_at ?? (input.status === "published" ? now : null);
    await db
      .prepare(
        `UPDATE posts SET slug = ?, title = ?, excerpt = ?, body_md = ?, status = ?,
         author_name = ?, author_email = ?, cover_key = ?, published_at = ?,
         updated_at = ?, updated_by = ? WHERE id = ?`,
      )
      .bind(
        input.slug,
        input.title,
        input.excerpt,
        input.body_md,
        input.status,
        input.author_name,
        input.author_email,
        input.cover_key,
        input.status === "published" ? publishedAt : publishedAt,
        now,
        editorEmail,
        id,
      )
      .run();
  }

  await db.prepare("DELETE FROM post_tags WHERE post_id = ?").bind(id).run();
  const tagIds = await ensureTagIds(db, input.tags);
  for (const tagId of tagIds) {
    await db
      .prepare("INSERT INTO post_tags (post_id, tag_id) VALUES (?, ?) ON CONFLICT DO NOTHING")
      .bind(id, tagId)
      .run();
  }

  const saved = await getById(db, id);
  if (!saved) throw new Error("Post vanished after save");
  await syncFts(db, saved);
  return saved;
}

export async function deletePost(db: D1Like, id: number): Promise<void> {
  await db.prepare("DELETE FROM posts_fts WHERE post_id = ?").bind(id).run();
  await db.prepare("DELETE FROM post_tags WHERE post_id = ?").bind(id).run();
  await db.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
}

export async function listMedia(db: D1Like): Promise<MediaRow[]> {
  const { results } = await db
    .prepare("SELECT id, key, filename, mime, size, alt_text, uploaded_by, created_at FROM media ORDER BY created_at DESC")
    .all<MediaRow>();
  return results;
}

export async function slugTaken(db: D1Like, slug: string, exceptId: number | null): Promise<boolean> {
  const row = await db
    .prepare("SELECT id FROM posts WHERE slug = ? AND (? IS NULL OR id != ?)")
    .bind(slug, exceptId, exceptId)
    .first<{ id: number }>();
  return row !== null;
}
