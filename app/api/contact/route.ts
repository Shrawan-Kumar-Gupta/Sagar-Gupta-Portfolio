import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Simple in-memory rate limit (per server instance). For stronger protection on serverless,
// add a shared store (e.g. Upstash Redis) or Cloudflare Turnstile.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_HITS;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

  // Same-origin check (blocks cross-site form posts).
  const origin = req.headers.get("origin");
  if (origin) {
    let originHost = "";
    try { originHost = new URL(origin).host; } catch { /* malformed Origin header */ }
    if (originHost !== req.headers.get("host")) return fail("Request not allowed.", 403);
  }
  if (!req.headers.get("content-type")?.includes("application/json")) return fail("Invalid request.", 415);

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return fail("Too many messages. Please try again in a few minutes.", 429);

  const raw = await req.text();
  if (raw.length > 12_000) return fail("Message is too long.", 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return fail("Invalid request.", 400); }

  // Spam traps: filled honeypot or a form submitted faster than a human could.
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : 0;
  if (clean(body.website, 50) !== "" || elapsed < 2500) return NextResponse.json({ ok: true });

  const name = oneLine(clean(body.name, 100));
  const email = oneLine(clean(body.email, 200));
  const subject = oneLine(clean(body.subject, 150));
  const message = clean(body.message, 3000);
  if (name.length < 2 || !emailRe.test(email) || subject.length < 3 || message.length < 10) return fail("Please check the form and try again.", 400);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return fail("The contact form is not set up yet. Please email sagars0813@gmail.com directly.", 503);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
        to: [to],
        reply_to: email,
        subject: `Portfolio message: ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`, // plain text only: no HTML injection
      }),
    });
    if (!res.ok) return fail("Message could not be sent. Please try again later.", 502);
    return NextResponse.json({ ok: true });
  } catch {
    return fail("Message could not be sent. Please try again later.", 502);
  }
}
