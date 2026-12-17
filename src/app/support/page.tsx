import type { Metadata } from "next";
import Link from "next/link";
import { reservationSupportEmail } from "@/lib/reservation-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Support", description: "Nexus Ring compatibility, downloads, and answers to common questions.", alternates: { canonical: "/support" } };
const questions = [
  ["Is Nexus Ring wearable?", "No. It is a USB-C desk dock that switches your configured mode when you move the magnetic totem."],
  ["Does joining the list charge me?", "No. The free waitlist is for updates. It is not an order, a purchase, or a guaranteed shipping slot."],
  ["Which platforms are supported?", "The docking demo shows a Windows prototype. Check the companion software and downloads pages for platform-specific availability and permissions."],
];
export default function SupportPage() {
  const vipEmail = reservationSupportEmail(process.env);
  return <main id="main" className="mx-auto w-full max-w-4xl bg-[#F4F1EA] text-black px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
    <h1 className="text-5xl font-semibold tracking-tight">Support</h1>
    <p className="mt-4 text-lg text-black/70">Compatibility, downloads, and answers.</p>
    <nav aria-label="Support resources" className="mt-7 flex flex-wrap gap-5 text-sm"><Link className="underline underline-offset-4" href="/software">Compatibility and software</Link><Link className="underline underline-offset-4" href="/download">Downloads</Link><Link className="underline underline-offset-4" href="/about">Contact the team</Link></nav>
    <section id="faq" className="mt-10 scroll-mt-24"><h2 className="mb-4 text-3xl font-semibold">FAQ</h2>{questions.map(([q, a]) => <details key={q} className="border-t border-[#303A48] py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-black/70">{a}</p></details>)}</section>
    <section id="vip-reservations" className="mt-10 scroll-mt-24">
      <h2 className="mb-4 text-3xl font-semibold">VIP reservations</h2>
      <p className="text-black/70">When Kickstarter goes live, VIPs receive a private link to the $89 Founder Edition reward, limited to 10 units. Open it in a browser and sign in to Kickstarter. A reservation does not guarantee a unit, and the pledge is separate.</p>
      <h3 className="mt-5 font-semibold">How do I request a refund?</h3>
      <p className="mt-2 text-black/70">{vipEmail
        ? <>Email <a className="underline underline-offset-4" href={`mailto:${vipEmail}?subject=Nexus%20Ring%20VIP%20refund`}>{vipEmail}</a></>
        : <>Use the merchant contact on your Stripe receipt.</>} Include the email you used to reserve and the receipt number. Do not send any card details.</p>
    </section>
  </main>;
}
