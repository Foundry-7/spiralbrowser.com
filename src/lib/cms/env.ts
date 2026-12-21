import { env as workerEnvRaw } from "cloudflare:workers";
import type { D1Like, R2Like } from "./types";

// Bindings come from cloudflare.config.ts (Astro 7 / @astrojs/cloudflare v15).
// `cloudflare:workers` only exists inside workerd, so imports stay in this
// module and only server-rendered routes pull it in. Public pages render an
// honest empty state when bindings are absent (fresh local checkout).
type WorkerEnv = {
  DB?: D1Like;
  MEDIA?: R2Like;
  ADMIN_DEV_EMAIL?: string;
  [key: string]: unknown;
};

const bound = (workerEnvRaw ?? {}) as unknown as WorkerEnv;

export async function getDb(): Promise<D1Like | null> {
  return bound.DB ?? null;
}

export async function getMedia(): Promise<R2Like | null> {
  return bound.MEDIA ?? null;
}

export async function devEditorEmail(): Promise<string> {
  return typeof bound.ADMIN_DEV_EMAIL === "string" && bound.ADMIN_DEV_EMAIL
    ? bound.ADMIN_DEV_EMAIL
    : "dev@local";
}
