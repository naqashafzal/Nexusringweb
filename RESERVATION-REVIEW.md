# Reservation-first review

Preview locally: install locked dependencies, build with npm run build, and run node scripts/verify-reservation.mjs. The smoke test uses a fake loopback signup destination only.

Before production, configure DISCORD_WEBHOOK_URL with a newly rotated server-side webhook, or set both SIGNUP_SHEET_URL and SIGNUP_SHEET_TOKEN for approved restricted storage. Leave NEXUS_VIP_RESERVATION_URL unset at build time until the VIP priority and refund terms are confirmed. The form does not report success when there is no configured destination or when all configured destinations reject the request.

Review access and retention for signup data. The repo already tracks a signup-log path; this change stops writing signup data into the working tree, but does not inspect, remove, or rewrite existing records or Git history. Do not publish the credential-removal diff before the old credential is rotated.
