import Link from "next/link";
import EarlyAccessForm from "@/components/EarlyAccessForm";
import FilmEmbed from "@/components/FilmEmbed";
import TrackedLink from "@/components/TrackedLink";
import { FinishPhoto, primaryClass } from "@/components/LaunchPages";
import { paidReservationUrl } from "@/lib/reservation-config";

export const dynamic = "force-dynamic";

export default function ReservePage() {
  const checkout = paidReservationUrl(process.env);
  return <main id="main" className="mx-auto w-full max-w-6xl px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
    <section className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
      <div>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Nexus Ring / Kickstarter prelaunch</p>
        <h1 className="max-w-[13ch] text-5xl font-semibold leading-none tracking-tight sm:text-6xl">Reserve your spot.</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#A5AFBD]">Want to back Nexus Ring when the campaign opens? Join the free list for launch updates, or see how the refundable VIP reservation works.</p>
        <div className="mt-6 flex flex-wrap items-center gap-4"><TrackedLink href="#paid" event="reserve_cta_click" source="/reserve" className={primaryClass}>See the $1 reservation</TrackedLink><a href="#reserve-form" className="text-sm underline underline-offset-4">Reserve free</a></div>
      </div>
      <FinishPhoto finish="day" preload />
    </section>
    <section aria-label="Choose your reservation" className="mt-10 grid items-start gap-5 md:grid-cols-2">
      <article id="paid" className="scroll-mt-28 rounded-3xl border border-[#D83A50]/65 bg-[#11151C] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#EB5268]">Launch-day VIP access</p>
        <h2 className="mt-2 text-3xl font-semibold">VIP reservation · $1 USD</h2>
        <p className="mt-3 leading-relaxed text-[#A5AFBD]">When Kickstarter goes live, VIPs get a private link to the $89 Founder Edition reward, limited to 10 units. The $1 deposit is refundable on request or if you pledge at launch.</p>
        <p className="mt-3 text-sm text-[#A5AFBD]">The link does not guarantee a unit or early entry to Kickstarter. This is not a product purchase or a Kickstarter pledge.</p>
        <div className="mt-6">
          {checkout ? <TrackedLink href={checkout} event="vip_cta_click" source="/reserve" className={primaryClass}>Reserve for $1 on Stripe</TrackedLink> : <p role="status" className="text-sm text-[#A5AFBD]">VIP reservations are not open here. You can still join the free waitlist.</p>}
        </div>
      </article>
      <article id="reserve-form" className="scroll-mt-28 rounded-3xl border border-[#303A48] bg-[#11151C] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#A5AFBD]">No payment</p>
        <h2 className="mt-2 text-3xl font-semibold">Free waitlist</h2>
        <p className="mt-3 mb-5 text-sm leading-relaxed text-[#A5AFBD]">Get an email when reservations open. Tell us your preferred finish if you like.</p>
        <EarlyAccessForm />
      </article>
    </section>
    <section aria-label="Watch the film" className="mt-12">
      <h2 className="text-3xl font-semibold">Watch the film.</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-[#A5AFBD]">Big Tech built a trap for your attention. We built the exit switch.</p>
      <div className="mt-6"><FilmEmbed /></div>
    </section>
    <p className="mt-7 text-sm text-[#A5AFBD]"><Link href="/product#finishes" className="underline underline-offset-4">Compare DAY and NIGHT</Link><span aria-hidden="true"> · </span><Link href="/support#vip-reservations" className="underline underline-offset-4">Reservation FAQ</Link></p>
  </main>;
}
