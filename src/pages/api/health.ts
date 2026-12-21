import type { APIRoute } from "astro";
import { getDb, getMedia } from "../../lib/cms/env";
import { json } from "../../lib/cms/auth";

export const prerender = false;

export const GET: APIRoute = async () => {
  const [db, media] = await Promise.all([getDb(), getMedia()]);
  let dbOk = false;
  if (db) {
    try {
      const row = await db.prepare("SELECT 1 AS ok").first<{ ok: number }>();
      dbOk = row?.ok === 1;
    } catch {
      dbOk = false;
    }
  }
  return json({ ok: true, db: dbOk, media: media !== null, ts: new Date().toISOString() }, dbOk ? 200 : 503);
};
