/**
 * Every site form posts here. We check the Cloudflare Turnstile token, then
 * forward the submission to Formspree. Bots without a valid token never
 * reach the inbox.
 */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xqpklprd";
const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TOKEN_FIELD = "cf-turnstile-response";

function clientIp(req: Request) {
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    ""
  );
}

async function verifyToken(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("[lead] TURNSTILE_SECRET_KEY is not set");
    return false;
  }
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch(SITEVERIFY, { method: "POST", body });
    const out = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!out.success) console.warn("[lead] Turnstile rejected", out["error-codes"]);
    return out.success === true;
  } catch (err) {
    console.error("[lead] Turnstile verify failed", err);
    return false;
  }
}

export async function POST(req: Request) {
  const wantsJson = (req.headers.get("accept") || "").includes("application/json");
  const referer = req.headers.get("referer") || "";

  const fail = (status: number, error: string) =>
    wantsJson
      ? Response.json({ ok: false, error }, { status })
      : Response.redirect(new URL(referer || "/contact", req.url), 303);

  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return fail(400, "bad_request");
  }

  const token = String(data.get(TOKEN_FIELD) || "");
  data.delete(TOKEN_FIELD);
  if (!token || !(await verifyToken(token, clientIp(req)))) {
    return fail(403, "verification_failed");
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (referer) headers.Referer = referer;
  const origin = req.headers.get("origin");
  if (origin) headers.Origin = origin;

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, { method: "POST", body: data, headers });
    if (!res.ok) {
      console.error("[lead] Formspree responded", res.status, await res.text().catch(() => ""));
      return fail(502, "send_failed");
    }
  } catch (err) {
    console.error("[lead] Formspree request failed", err);
    return fail(502, "send_failed");
  }

  return wantsJson ? Response.json({ ok: true }) : Response.redirect(new URL("/thank-you", req.url), 303);
}
