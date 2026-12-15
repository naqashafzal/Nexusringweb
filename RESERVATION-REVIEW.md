# Reservation-first review

Run npm run build, then node scripts/verify-reservation.mjs for a safe smoke test with a loopback signup destination. Run node scripts/verify-paid-reservations.mjs to test paid counting against synthetic Stripe records. Neither test charges a card or submits a live signup.

The public $1 Nexus Ring VIP Stripe checkout was verified in live mode without placing a payment. Production on Vercel uses that existing Payment Link by default; you can override it with NEXUS_VIP_RESERVATION_URL or disable it with NEXUS_VIP_RESERVATIONS_ENABLED=false. Vercel previews never open payment links. Keep the displayed priority and refund terms aligned with Stripe.

For paid demand, use the Nexus VIP Payment Link’s completed payments in Stripe, not page views or button clicks. For a private aggregate report, set STRIPE_RESERVATION_RESTRICTED_KEY (a live, read-only restricted key with Checkout Sessions, Payment Intents, and Charges read access) and STRIPE_RESERVATION_PAYMENT_LINK_ID (its plink_ ID) locally, then run node scripts/count-paid-reservations.mjs. It prints totals only. It excludes unpaid, refunded (including partial), disputed, test and off-link payments, and reports reservations separately from unique buyer emails. It does not infer Kickstarter pledges or read any campaign payments.

Before production, configure DISCORD_WEBHOOK_URL with a newly rotated server-side webhook, or set both SIGNUP_SHEET_URL and SIGNUP_SHEET_TOKEN for approved restricted storage. Review access and retention for the signup-log path already in the repo. This change does not inspect, remove, or rewrite existing records or Git history. Review campaign image usage and keep the lifestyle visualization distinct from the exact CAD views and real prototype clip.
