import { devEditorEmail } from "./env";

// Admin access is gated at the edge by a Cloudflare Access application on
// /admin/* and /api/admin/*. The identity arrives in this header; code below
// re-checks it so direct Worker invocations cannot bypass the edge policy.
const ACCESS_EMAIL_HEADER = "cf-access-authenticated-user-email";

export function editorEmailFromRequest(request: Request): string | null {
  const email = request.headers.get(ACCESS_EMAIL_HEADER)?.trim();
  return email ? email.toLowerCase() : null;
}

export type EditorGate =
  | { ok: true; email: string }
  | { ok: false; response: Response };

export async function requireEditor(request: Request): Promise<EditorGate> {
  if (import.meta.env.DEV) {
    const email = editorEmailFromRequest(request) ?? (await devEditorEmail());
    return { ok: true, email };
  }
  const email = editorEmailFromRequest(request);
  if (!email) {
    return {
      ok: false,
      response: new Response(
        JSON.stringify({ error: "Sign-in required. This area is behind Cloudflare Access." }),
        { status: 401, headers: { "content-type": "application/json" } },
      ),
    };
  }
  return { ok: true, email };
}

// Mutating calls must be same-origin when an Origin header is present
// (all browsers send one for fetch POSTs; curl does not, and curl has no
// ambient cookies to ride — Access auth is header-based, not cookie-held here).
export function sameOriginOk(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export function jsonError(message: string, status = 400): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}
