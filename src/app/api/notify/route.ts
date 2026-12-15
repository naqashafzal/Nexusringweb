import { NextResponse } from "next/server";

// Temporary fallbacks (already public in this repo's history) so merging
// never darkens free signups before Vercel env vars are set. Remove once
// SIGNUP_SHEET_URL / SIGNUP_SHEET_TOKEN are configured in production.
const SHEET_URL_FALLBACK = "https://script.google.com/macros/s/AKfycbz-iiqsIXKk3prfIIKsVLVypOLrfnDhDGF6vizo10x2bcOlGcvmQ6g_BFnSYSnvtyrZfQ/exec";
const SHEET_TOKEN_FALLBACK = "nexus-reserve-2027";

const attempts = new Map<string, { count: number; expiresAt: number }>();
const submitted = new Map<string, number>();
const acceptableTypes = new Set(["waitlist", "free", "reservation", "vip", "contact_inquiry"]);
const safe = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const ok = () => NextResponse.json({ success: true });
const error = (message: string, status: number) => NextResponse.json({ error: message }, { status });

async function send(url: string, body: object) {
  try {
    const result = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8_000),
    });
    return result.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const now = Date.now();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const current = attempts.get(ip);
  if (current && current.expiresAt > now) {
    if (current.count >= 10) return error("Too many requests. Try again in a minute.", 429);
    current.count++;
  } else attempts.set(ip, { count: 1, expiresAt: now + 60_000 });
  if (attempts.size > 2000) for (const [key, value] of attempts) if (value.expiresAt <= now) attempts.delete(key);
  if (submitted.size > 2000) for (const [key, value] of submitted) if (value <= now) submitted.delete(key);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return error("Invalid signup.", 400);
  const type = body.type ?? "waitlist";
  if (typeof type !== "string" || !acceptableTypes.has(type)) return error("Invalid signup type.", 400);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return error("Enter a valid email address.", 400);

  const source = safe(body.source, 50) || "/";
  const tier = safe(body.tier, 80) || "Early access";
  const finish = safe(body.finish, 50);
  const price = safe(body.price, 40);
  const contact = type === "contact_inquiry";
  const key = JSON.stringify([type, email, tier, finish]);
  if (!contact && (submitted.get(key) ?? 0) > now) return ok();

  const discord = process.env.DISCORD_WEBHOOK_URL?.trim();
  const sheet = process.env.SIGNUP_SHEET_URL?.trim() || SHEET_URL_FALLBACK;
  const token = process.env.SIGNUP_SHEET_TOKEN?.trim() || SHEET_TOKEN_FALLBACK;
  const requests: Promise<boolean>[] = [];
  if (discord) {
    requests.push(send(discord, {
      username: "Nexus Ring Bot",
      allowed_mentions: { parse: [] },
      embeds: [{
        title: contact ? "New project inquiry" : "New Nexus Ring signup",
        color: 0xd83a50,
        fields: contact ? [
          { name: "Sender", value: safe(body.name, 100) || "Not provided" },
          { name: "Email", value: email },
          { name: "Message", value: safe(body.message, 1000) || "Not provided" },
          { name: "Source", value: source },
        ] : [
          { name: "Email", value: email },
          { name: "Interest", value: [tier, finish, price].filter(Boolean).join(" / ") },
          { name: "Path", value: type },
          { name: "Source", value: source },
        ],
        timestamp: new Date(now).toISOString(),
      }],
    }));
  }
  if (!contact && sheet && token) {
    requests.push(send(sheet, { token, email, type, tier, finish: finish || null, price: price || null, source }));
  }
  if (!requests.length) return error("Registrations are temporarily unavailable.", 503);
  if (!(await Promise.all(requests)).some(Boolean)) return error("Could not save your registration. Please try again shortly.", 502);
  if (!contact) submitted.set(key, now + 300_000);
  return ok();
}
