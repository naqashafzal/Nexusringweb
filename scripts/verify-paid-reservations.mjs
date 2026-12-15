import assert from "node:assert/strict";
import { reservationWindow, summarizePaidReservations } from "./count-paid-reservations.mjs";
const paymentLink = "plink_test";
const window = reservationWindow("2027-01-01T00:00:00Z", "2027-02-01T00:00:00Z");
assert.throws(() => reservationWindow("2027-02-30T00:00:00Z", "2027-04-01T00:00:00Z"));
assert.throws(() => reservationWindow("2027-02-01T00:00:00Z", "2027-01-01T00:00:00Z"));
function session(id, email, changes = {}) {
  return {
    id, created: window.from, customer_details: { email }, payment_link: paymentLink, livemode: true, status: "complete", payment_status: "paid", currency: "usd",
    amount_total: 100, payment_intent: { status: "succeeded", latest_charge: { refunded: false, disputed: false, amount_refunded: 0 } },
    ...changes,
  };
}
function charge(flags) {
  return { payment_intent: { status: "succeeded", latest_charge: { refunded: false, disputed: false, amount_refunded: 0, ...flags } } };
}
const rows = [
  session("before", "before@example.invalid", { created: window.from - 1 }),
  session("after", "after@example.invalid", { created: window.until }),
  session("a", "Maker@example.invalid"), session("b", "maker@example.invalid"), session("b", "maker@example.invalid"),
  session("c", "refund@example.invalid", charge({ refunded: true, amount_refunded: 100 })),
  session("d", "partial@example.invalid", charge({ amount_refunded: 25 })),
  session("e", "dispute@example.invalid", charge({ disputed: true })),
  session("f", "pending@example.invalid", { payment_status: "unpaid" }),
  session("g", "test@example.invalid", { livemode: false }),
  session("h", "other@example.invalid", { payment_link: "plink_other" }),
  session("i", null),
  session("localized", "local@example.invalid", { currency: "pkr", amount_total: 28779 }),
  session("j", "unknown@example.invalid", { payment_intent: "pi_notexpanded" }),
];
assert.deepEqual(summarizePaidReservations(rows, paymentLink, window), {
  paidReservations: 4, uniqueBuyerEmails: 2, paidReservationsWithoutEmail: 1, excludedForReview: 1,
});
console.log("Paid reservation count passed: repeat buyers and sessions, refunds, disputes, test and unpaid sessions, and missing contact/charge data.");
