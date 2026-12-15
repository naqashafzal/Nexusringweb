import { pathToFileURL } from "node:url";

export function reservationWindow(start, end) {
  const parse = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value ?? "")) throw new Error("Use UTC timestamps such as 2027-01-01T00:00:00Z.");
    const date = new Date(value);
    if (!Number.isFinite(date.getTime()) || date.toISOString() !== value.replace("Z", ".000Z")) throw new Error("Invalid UTC cohort timestamp.");
    return date.getTime() / 1000;
  };
  const from = parse(start), until = parse(end);
  if (from >= until) throw new Error("The cohort end must be after its start.");
  return { from, until };
}

export function summarizePaidReservations(sessions, paymentLink, { from, until }) {
  const buyers = new Set();
  let paidReservations = 0;
  let missingIdentity = 0;
  let excludedForReview = 0;
  const seen = new Set();
  for (const s of sessions) {
    if (s.payment_link !== paymentLink || !s.livemode || s.status !== "complete" || s.payment_status !== "paid" || seen.has(s.id)) continue;
    if (!Number.isInteger(s.created) || s.created < from || s.created >= until) continue;
    seen.add(s.id);
    const intent = s.payment_intent;
    const charge = typeof intent === "object" ? intent?.latest_charge : null;
    if (typeof s.amount_total !== "number" || s.amount_total <= 0 || intent?.status !== "succeeded" ||
      !charge || typeof charge !== "object" || typeof charge.amount_refunded !== "number") {
      excludedForReview++;
      continue;
    }
    if (charge.refunded || charge.disputed || charge.amount_refunded > 0) continue;
    paidReservations++;
    const email = s.customer_details?.email || s.customer_email;
    if (typeof email === "string" && email.trim()) buyers.add(email.trim().toLowerCase());
    else missingIdentity++;
  }
  return { paidReservations, uniqueBuyerEmails: buyers.size, paidReservationsWithoutEmail: missingIdentity, excludedForReview };
}

async function main() {
  const key = process.env.STRIPE_RESERVATION_RESTRICTED_KEY;
  const link = process.env.STRIPE_RESERVATION_PAYMENT_LINK_ID;
  if (!key?.startsWith("rk_live_") || !/^plink_[A-Za-z0-9]+$/.test(link ?? "")) {
    throw new Error("Set a live read-only Stripe restricted key and the Nexus VIP plink_ ID locally.");
  }
  const start = process.env.STRIPE_RESERVATION_COHORT_START;
  const end = process.env.STRIPE_RESERVATION_COHORT_END;
  const window = reservationWindow(start, end);
  let cursor;
  const sessions = [];
  do {
    const url = new URL("https://api.stripe.com/v1/checkout/sessions");
    url.searchParams.set("payment_link", link);
    url.searchParams.set("status", "complete");
    url.searchParams.set("limit", "100");
    url.searchParams.set("created[gte]", String(window.from));
    url.searchParams.set("created[lt]", String(window.until));
    url.searchParams.append("expand[]", "data.payment_intent.latest_charge");
    if (cursor) url.searchParams.set("starting_after", cursor);
    const res = await fetch(url, {
      headers: { Authorization: "Bearer " + key },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error("Stripe read failed (HTTP " + res.status + "). Check restricted permissions and Payment Link ID.");
    const page = await res.json();
    if (!Array.isArray(page.data) || (page.has_more && (!page.data.length || page.data.at(-1)?.id === cursor))) {
      throw new Error("Unexpected Stripe pagination response.");
    }
    sessions.push(...page.data);
    cursor = page.has_more ? page.data.at(-1).id : null;
  } while (cursor);
  console.log(JSON.stringify({ start, end, ...summarizePaidReservations(sessions, link, window) }, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
