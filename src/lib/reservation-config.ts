const existingVerifiedPaymentLink = "https://buy.stripe.com/9B6aEWdqOegM36ueRycbC00";

export function paidReservationUrl(env: Record<string, string | undefined>): string | null {
  if (env.VERCEL_ENV === "preview" || env.NEXUS_VIP_RESERVATIONS_ENABLED === "false") return null;
  const url = env.NEXUS_VIP_RESERVATION_URL?.trim()
    || (env.VERCEL_ENV === "production" ? existingVerifiedPaymentLink : "");
  return /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/.test(url) ? url : null;
}
