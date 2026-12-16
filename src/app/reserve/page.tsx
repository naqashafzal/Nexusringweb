import Image from "next/image";
import Link from "next/link";
import FilmEmbed from "@/components/FilmEmbed";
import ReservationFunnel from "@/components/ReservationFunnel";
import { paidReservationUrl } from "@/lib/reservation-config";

export const dynamic = "force-dynamic";

const modes = [
  { name: "Deep Work", colour: "Crimson", dot: "bg-[#D83A50]", glow: "shadow-[0_0_24px_rgba(216,58,80,.8)]", line: "Feeds stripped. Tutorials kept. One thing, fully." },
  { name: "Creative", colour: "Violet", dot: "bg-violet-500", glow: "shadow-[0_0_24px_rgba(139,92,246,.8)]", line: "Ideas in, noise out. Make the thing." },
  { name: "Meeting", colour: "Cyan", dot: "bg-cyan-400", glow: "shadow-[0_0_24px_rgba(34,211,238,.8)]", line: "Present. Phone quiet, people first." },
  { name: "Break", colour: "Amber", dot: "bg-amber-400", glow: "shadow-[0_0_24px_rgba(251,191,36,.8)]", line: "Real rest. Then back, on purpose." },
];

const faqs = [
  ["Is reserving really free?", "Yes. Email only — no card, no charge, nothing owed. You pay on Kickstarter at launch, only if you choose to back."],
  ["What is Nexus Ring, exactly?", "A metal USB-C desk dock with a magnetic totem — not a wearable, not a health tracker. Dock the totem in a mode well and your PC (Windows, macOS, Linux) and phone (Android and iOS) switch together."],
  ["When does it launch?", "Kickstarter prelaunch opens 1 January 2027. Reserving puts your launch email ahead of the public announcement."],
  ["What does the $1 VIP upgrade do?", "It’s optional, after your free reservation. Only 10 VIPs get Founder at $89, with a private launch-day link. Free reservations are for the $109 public Founder price and do not lock $89. The $1 is refundable on request."],
  ["Subscriptions?", "Zero. It runs locally. Buy the dock, own the ritual."],
];

export default function ReservePage() {
  const checkout = paidReservationUrl(process.env);
  return (
    <main id="main" className="w-full overflow-x-clip">
      {/* HERO */}
      <section className="relative">
        <div aria-hidden className="absolute inset-0">
          <Image src="/images/launch/nexus-night-desk-render.webp" alt="" fill preload sizes="100vw" className="object-cover object-[70%_center] opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080A0E] via-[#080A0E]/85 to-[#080A0E]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080A0E] via-transparent to-[#080A0E]/60" />
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-28 sm:px-10 sm:pt-36 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pb-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#D83A50]/50 bg-[#b4233d]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[.16em] text-[#EB5268]">
              <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-[#D83A50]" /> Kickstarter prelaunch · 1 Jan 2027
            </p>
            <h1 className="mt-6 max-w-[14ch] text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
              Less scroll.<br /><span className="text-[#EB5268]">More life.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#C6CDD8] sm:text-xl">
              They used brain science to trap you in the feed. Nexus Ring is a metal desk dock that switches your PC and phone into the mode <em className="not-italic text-white">you</em> chose — with one physical ritual.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-[#A5AFBD]">
              Dock the magnetic totem. Deep Work, Creative, Meeting, or Break. Shorts and feeds disappear; the tutorial you actually need stays.
            </p>
            <ul className="mt-7 grid max-w-xl gap-2.5 text-sm font-medium text-[#E6EAF0] sm:grid-cols-2">
              {["Free to reserve — no card", "Founder $109 · $89 VIP-only (10)", "PC + phone, together", "100% local · zero subscriptions"].map((t) => (
                <li key={t} className="flex items-center gap-2.5"><span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-xs text-emerald-300">✓</span>{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2" aria-label="Four modes">
              {modes.map((m) => (
                <span key={m.name} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-bold backdrop-blur">
                  <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${m.dot} ${m.glow}`} />{m.name}
                </span>
              ))}
            </div>
          </div>

          <div id="reserve-form" className="scroll-mt-28 rounded-[2rem] border border-white/12 bg-[#11151C]/95 p-6 shadow-[0_40px_120px_rgba(0,0,0,.65)] backdrop-blur sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">Reserve free · 30 seconds</p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight">Claim your launch spot.</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A5AFBD]">Free reservation = launch access at Founder $109 (next 100, then $199). Only 10 VIPs who add the optional $1 get $89. No card to reserve.</p>
            <div className="mt-6"><ReservationFunnel checkout={checkout} /></div>
          </div>
        </div>
      </section>

      {/* RITUAL */}
      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-10 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#EB5268]">The ritual</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">One dock. Four states of mind.</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#A5AFBD]">Willpower loses to a thousand engineers. A physical object on your desk doesn’t argue — it decides, with you.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modes.map((m) => (
            <article key={m.name} className="rounded-3xl border border-[#303A48] bg-[#11151C] p-6">
              <span aria-hidden className={`block h-4 w-4 rounded-full ${m.dot} ${m.glow}`} />
              <h3 className="mt-5 text-xl font-semibold">{m.name}</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-[.16em] text-[#778292]">{m.colour}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#A5AFBD]">{m.line}</p>
            </article>
          ))}
        </div>
        <div className="relative mt-6 overflow-hidden rounded-[2rem] border border-[#303A48]">
          <Image src="/images/launch/nexus-day-night-desk.webp" alt="Nexus Ring in Day Silver and Night Obsidian Black on a desk" width={1536} height={1024} sizes="(min-width:1280px) 1200px, 95vw" className="h-auto w-full object-cover" />
          <p className="absolute bottom-4 left-4 rounded-full bg-black/65 px-4 py-2 text-xs font-bold backdrop-blur">Day Silver · Night Obsidian Black — metal USB-C desk dock, not a wearable</p>
        </div>
      </section>

      {/* HOW / TRUST */}
      <section className="border-y border-[#303A48] bg-[#0C1016]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 sm:px-10 lg:grid-cols-3 lg:py-20">
          {[
            ["1 · Reserve free, today", "Pick finish and edition, leave your email. No card, no charge, no obligation — ever."],
            ["2 · Prelaunch, 1 Jan 2027", "Your launch email lands before the public Kickstarter prelaunch page opens."],
            ["3 · Back on Kickstarter", "Pay there, protected by Kickstarter, only if you still want one. Walk away anytime before that."],
          ].map(([t, b]) => (
            <article key={t}><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2.5 leading-relaxed text-[#A5AFBD]">{b}</p></article>
          ))}
        </div>
      </section>

      {/* FILM + FAQ */}
      <section className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#EB5268]">The film</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight">Keep the tutorial.<br />Kill the trap.</h2>
          <div className="mt-7"><FilmEmbed /></div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#EB5268]">Straight answers</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight">Before you reserve</h2>
          <div className="mt-7 divide-y divide-[#303A48] border-y border-[#303A48]">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold marker:hidden [&::-webkit-details-marker]:hidden">{q}<span aria-hidden className="float-right text-[#EB5268] transition group-open:rotate-45">+</span></summary>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5AFBD]">{a}</p>
              </details>
            ))}
          </div>
          <a href="#reserve-form" className="mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#b4233d] px-6 py-4 text-base font-bold text-white shadow-[0_12px_40px_rgba(180,35,61,.45)] hover:bg-[#941d32] sm:w-auto">Reserve my spot — free →</a>
          <p className="mt-4 text-sm text-[#A5AFBD]"><Link href="/product#finishes" className="underline underline-offset-4">Compare DAY and NIGHT</Link> · <Link href="/support#vip-reservations" className="underline underline-offset-4">Reservation FAQ</Link></p>
        </div>
      </section>

      {/* MOBILE STICKY CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080A0E]/92 p-3 backdrop-blur lg:hidden">
        <a href="#reserve-form" className="flex min-h-13 items-center justify-center rounded-full bg-[#b4233d] px-6 py-3.5 font-bold text-white">Reserve free — Founder $109 →</a>
      </div>
      <div aria-hidden className="h-20 lg:hidden" />
    </main>
  );
}
