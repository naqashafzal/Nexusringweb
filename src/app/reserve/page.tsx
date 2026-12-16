import Link from "next/link";
import FilmEmbed from "@/components/FilmEmbed";
import ReservationFunnel from "@/components/ReservationFunnel";
import { FinishPhoto } from "@/components/LaunchPages";
import { paidReservationUrl } from "@/lib/reservation-config";

export const dynamic = "force-dynamic";

const modes = [
  ["Deep Work", "Crimson", "bg-[#D83A50]"],
  ["Creative", "Violet", "bg-violet-500"],
  ["Meeting", "Cyan", "bg-cyan-400"],
  ["Break", "Amber", "bg-amber-400"],
] as const;

export default function ReservePage() {
  const checkout = paidReservationUrl(process.env);
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
      <section className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Nexus Ring · Kickstarter prelaunch 1 Jan 2027</p>
          <h1 className="max-w-[13ch] text-5xl font-semibold leading-none tracking-tight sm:text-6xl">Reserve yours. Free.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#A5AFBD]">
            Nexus Ring is a metal USB-C desk dock with a magnetic totem — not a wearable. Dock the totem, choose a mode, and your PC and phone switch with you. Less scroll. More life.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[#C6CDD8]">
            <li>✓ No payment today, no card asked</li>
            <li>✓ Launch email before the Kickstarter prelaunch</li>
            <li>✓ You only pay on Kickstarter, if you choose to back</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-2" aria-label="Four modes">
            {modes.map(([name, colour, dot]) => (
              <span key={name} className="inline-flex items-center gap-2 rounded-full border border-[#303A48] px-3 py-1.5 text-xs font-semibold">
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dot}`} />{name} · {colour}
              </span>
            ))}
          </div>
        </div>
        <FinishPhoto finish="day" preload />
      </section>

      <section id="reserve-form" aria-label="Free reservation" className="mt-12 scroll-mt-28 rounded-3xl border border-[#303A48] bg-[#11151C] p-6 sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[.16em] text-emerald-300">Free reservation</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Three steps. No money.</h2>
          <p className="mt-3 leading-relaxed text-[#A5AFBD]">Pick a finish and edition so we know what to make first. Founder Edition starts at $89 early bird ($109 next, $199 later); Maker Edition is $79.</p>
        </div>
        <ReservationFunnel checkout={checkout} />
      </section>

      <section aria-label="How launch works" className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          ["1 · Reserve free", "Today. Email only — nothing charged, nothing owed."],
          ["2 · Prelaunch, 1 Jan 2027", "We email your launch link before the Kickstarter prelaunch page opens."],
          ["3 · Back on Kickstarter", "Pay there, on Kickstarter, only if you still want one."],
        ].map(([title, body]) => (
          <article key={title} className="rounded-3xl border border-[#303A48] bg-[#11151C] p-6">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A5AFBD]">{body}</p>
          </article>
        ))}
      </section>

      <section aria-label="Watch the film" className="mt-12">
        <h2 className="text-3xl font-semibold">Watch the film.</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-[#A5AFBD]">Keep the tutorial. Kill the trap.</p>
        <div className="mt-6"><FilmEmbed /></div>
      </section>

      <p className="mt-7 text-sm text-[#A5AFBD]">
        <Link href="/product#finishes" className="underline underline-offset-4">Compare DAY and NIGHT</Link>
        <span aria-hidden="true"> · </span>
        <Link href="/support#vip-reservations" className="underline underline-offset-4">Reservation FAQ</Link>
      </p>
    </main>
  );
}
