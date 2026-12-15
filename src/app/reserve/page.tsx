import Link from "next/link";
import EarlyAccessForm from "@/components/EarlyAccessForm";

export default function ReservePage() {
  const url = process.env.NEXUS_VIP_RESERVATION_URL;
  const vip = url && /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(url) ? url : null;
  return <main id="main" className="mx-auto w-full max-w-2xl px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
    <p className="mb-4 text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Nexus Ring / Early access</p>
    <h1 className="text-5xl font-semibold leading-none tracking-tight sm:text-6xl">Join the free waitlist.</h1>
    <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#A5AFBD]">Get an email when reservations open. No payment or commitment today.</p>
    <div id="reserve-form" className="mt-8 scroll-mt-24 rounded-3xl border border-[#303A48] bg-[#11151C] p-5 sm:p-8"><EarlyAccessForm /></div>
    {vip && <p id="choose-path" className="mt-7 text-sm text-[#A5AFBD]">Prefer the paid option? <a className="underline underline-offset-4" href={vip}>View the $1 VIP option on Stripe</a>.</p>}
    <p className="mt-7 text-sm text-[#A5AFBD]"><Link href="/product#finishes" className="underline underline-offset-4">Compare DAY and NIGHT</Link><span aria-hidden="true"> · </span><Link href="/support#faq" className="underline underline-offset-4">Waitlist FAQ</Link></p>
  </main>;
}
