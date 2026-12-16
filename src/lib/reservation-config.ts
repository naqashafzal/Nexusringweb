export function reservationSupportEmail(env: Record<string, string | undefined>): string | null {
  const value = env.NEXUS_VIP_SUPPORT_EMAIL?.trim();
  return value && /^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value) ? value : null;
}
export function paidReservationUrl(env: Record<string, string | undefined>): string | null {
  if (env.VERCEL_ENV !== "production" || env.NEXUS_VIP_RESERVATIONS_ENABLED !== "true" || !reservationSupportEmail(env)) return null;
  const url = env.NEXUS_VIP_RESERVATION_URL?.trim() ?? "";
  return /^https:\/\/buy\.stripe\.com\/(?!test_)[A-Za-z0-9_]+$/.test(url) ? url : null;
}
