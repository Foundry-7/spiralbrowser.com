// Minimal structural types for the Cloudflare bindings the CMS uses.
// Kept local so the code does not depend on generated worker types.

export interface D1RunResult {
  success: boolean;
  meta?: { changes?: number; last_row_id?: number };
}

export interface D1Prepared {
  bind(...values: unknown[]): D1Prepared;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }>;
  run(): Promise<D1RunResult>;
}

export interface D1Like {
  prepare(sql: string): D1Prepared;
  batch<T = unknown>(statements: D1Prepared[]): Promise<T[]>;
}

export interface R2ObjectLike {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpEtag?: string;
  size?: number;
}

export interface R2Like {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array,
    options?: { httpMetadata?: { contentType?: string; cacheControl?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<R2ObjectLike | null>;
  delete(key: string): Promise<unknown>;
}

export type PostStatus = "draft" | "published" | "archived";

export interface PostRow {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body_md: string;
  status: PostStatus;
  author_name: string;
  author_email: string;
  cover_key: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string;
  updated_by: string;
}

export interface TagRef {
  name: string;
  slug: string;
}

export interface Post extends PostRow {
  tags: TagRef[];
}

export interface MediaRow {
  id: number;
  key: string;
  filename: string;
  mime: string;
  size: number;
  alt_text: string;
  uploaded_by: string;
  created_at: string;
}

export interface PostInput {
  slug: string;
  title: string;
  excerpt: string;
  body_md: string;
  status: PostStatus;
  author_name: string;
  author_email: string;
  cover_key: string | null;
  tags: string[];
}
