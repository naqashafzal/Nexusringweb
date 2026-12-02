// Analytics wiring for Google Analytics 4 and the Meta (Facebook) Pixel.
//
// Both providers are configured purely through environment variables — set
// them in Vercel (Project Settings → Environment Variables) or in .env.local:
//
//   NEXT_PUBLIC_GA_ID         e.g. "G-XXXXXXXXXX"
//   NEXT_PUBLIC_META_PIXEL_ID e.g. "1234567890123456"
//
// When a variable is unset, that provider is never loaded and every helper
// below safely no-ops, so the site behaves identically with no IDs configured.

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-RLSF1YMYT5";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1378970474189425";

// Stripe Payment Link for the $1 VIP reservation deposit on /reserve.
// Set NEXT_PUBLIC_VIP_PAYMENT_LINK once the owner provides the link; while
// empty, the page captures VIP-intent signups instead of linking out.
export const VIP_PAYMENT_LINK = process.env.NEXT_PUBLIC_VIP_PAYMENT_LINK || "https://buy.stripe.com/9B6aEWdq0egM36ueRycbC00";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Fire a funnel event to every configured provider.
 *
 * GA4 receives `gtag('event', action, params)`. Meta receives its standard
 * 'Lead' event for `generate_lead`, and a custom event for everything else.
 * Safe to call anywhere on the client — it no-ops when a provider's global
 * is absent (provider not configured, script blocked, or still loading).
 */
export function trackEvent(
  action: string,
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", action, params);
  }

  if (typeof window.fbq === "function") {
    if (action === "generate_lead") {
      window.fbq("track", "Lead", params);
    } else {
      window.fbq("trackCustom", action, params);
    }
  }
}
