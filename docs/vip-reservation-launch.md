# VIP reservation launch checklist

This is for the new relaunch cohort only. Keep historical Stripe payments and customer terms separate. Do not revoke access or refund existing buyers as part of site deployment. No production checkout is enabled by default in this branch.

## Kickstarter draft
- Create a Founder Edition reward with Audience → Select backers only (Secret Reward). Confirm price and allocation in the draft; don't spend the same inventory on public tiers. If you want VIPs to have a unit guaranteed, use a separately verified allocation process; a private link alone does not allocate a unit and can be forwarded.
- Copy the private link to your team's secure launch list, never to the website/repo. Send it only at launch to eligible paid buyers. It works on desktop/mobile web for signed-in backers once the campaign is live. Don't promise that they can pledge 24 hours early. See [Kickstarter's instructions](https://help.kickstarter.com/en-us/articles/16236377-what-are-secret-rewards).

## Stripe sandbox, no live money
1. In the Nexus Ring merchant account, switch to a sandbox using the account picker. Create a test-only USD 1 one-time Payment Link, separate from both past buyers and the new production link. Name it Nexus Ring VIP Reservation. Use only the operator's own test contact address and [Stripe test payment details](https://docs.stripe.com/testing).
2. Complete the test checkout. In the sandbox, verify one successful payment, matching price, correct payment link, and captured email. Check what the buyer actually sees on the confirmation page. Sandbox receipt email delivery is restricted; don't count a dashboard receipt preview as an email arriving. Test the team's separate VIP confirmation and launch-link email on an operator-owned inbox before enabling.
3. Refund the test payment in the sandbox, verify the full refund on the original payment, and test that the reservation does not appear on a simulated launch list. Test repeat payments from one email and declined or incomplete checkout. No real buyer emails, live charges, or live refunds during this check.

## Publish only after verification
- Use a new dedicated live Payment Link after QA. Verify the contact inbox accepts replies and set NEXUS_VIP_SUPPORT_EMAIL, the new NEXUS_VIP_RESERVATION_URL and NEXUS_VIP_RESERVATIONS_ENABLED=true in Vercel Production only. Preview must never open payments. Retest the free signup destination before merging.
- Confirm who sends the receipt/confirmation and launch link and who handles refund requests or launch pledges. Reconcile paid buyers against the pledge report with a verified reference; don't assume that Stripe and Kickstarter emails match. Keep the launch operations and buyer data out of the public repo.
- For the relaunch report set STRIPE_RESERVATION_PAYMENT_LINK_ID, STRIPE_RESERVATION_RESTRICTED_KEY (read-only, local only), STRIPE_RESERVATION_COHORT_START and STRIPE_RESERVATION_COHORT_END (UTC, second precision, end exclusive). Run node scripts/count-paid-reservations.mjs. Report unique emails for active paid reservations separately from the number of payments and actual Kickstarter pledges. It excludes refunded, disputed and test payments and flags missing payment detail for review.
