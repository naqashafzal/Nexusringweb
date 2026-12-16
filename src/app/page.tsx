import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinishPhoto, primaryClass } from "@/components/LaunchPages";
import ExplodedView from "@/components/ExplodedView";
import VenomLink from "@/components/VenomLink";
import FilmEmbed from "@/components/FilmEmbed";
import EmailCapture from "@/components/EmailCapture";
import CountdownBar from "@/components/CountdownBar";

const description =
  "Nexus Ring is a physical switch for focus: dock the magnetic totem and your PC and phone enter Deep Work, Creative, Meeting, or Break. Less Scroll. More Life.";

export const metadata: Metadata = {
  title: { absolute: "Nexus Ring | Less Scroll. More Life." },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Nexus Ring | Less Scroll. More Life.", description, url: "/", images: ["/images/launch/nexus-night-desk-render.webp"] },
  twitter: { card: "summary_large_image", title: "Nexus Ring | Less Scroll. More Life.", description, images: ["/images/launch/nexus-night-desk-render.webp"] },
};

const MODES = [
  {
    name: "Deep Work", color: "#D83A50", glow: "rgba(216,58,80,.35)",
    line: "Feeds and Shorts stripped. Your tools open. One task, protected.",
    detail: "Keep the Tutorial. Kill the Trap — search and direct videos still work.",
  },
  {
    name: "Creative", color: "#8B5CF6", glow: "rgba(139,92,246,.35)",
    line: "Reference open, rabbit holes closed. Consume with intent, then create.",
    detail: "Tutorial player and a guard that notices when watching replaces making.",
  },
  {
    name: "Meeting", color: "#22D3EE", glow: "rgba(34,211,238,.30)",
    line: "One click to join. Notifications silenced. Screen-share shield on.",
    detail: "Your dock glows cyan — everyone can see you are in the room.",
  },
  {
    name: "Break", color: "#F59E0B", glow: "rgba(245,158,11,.30)",
    line: "Real rest: breathing, 20-20-20 for your eyes, feeds stay paused.",
    detail: "A break that actually restores you — not a scroll in disguise.",
  },
];

const FAQS: [string, string][] = [
  ["Does it work with iPhone?", "Yes. Full support for Android and iOS, plus Windows, macOS and Linux on your computer. Docking the totem switches all of them together."],
  ["Is there a subscription?", "No. Zero subscriptions, ever. The core apps are yours for life with the hardware."],
  ["What exactly does the $1 VIP reservation do?", "It reserves your access to a private Kickstarter link for the $89 Founder Edition — only 10 units — on launch day. The $1 is fully refundable anytime, and refunded when you pledge. It is not a purchase or a pledge."],
  ["When does it ship?", "The Kickstarter prelaunch opens January 1, 2027. Hardware delivery is estimated for July 2027; shipping is charged after the campaign so you pay the real cost for your country."],
  ["What about my privacy?", "Everything runs 100% locally on your devices. No cloud account, no tracking of what you block or browse."],
  ["Can I still use YouTube for work?", "Yes — that is the point. Nexus strips the feed and Shorts, but search and direct tutorial links keep working. Keep the Tutorial. Kill the Trap."],
];

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-24 pt-24 sm:px-10 sm:pt-32">
      <CountdownBar />

      {/* HERO */}
      <section className="grid items-center gap-8 pb-12 pt-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.20em] text-[#EB5268]">Less Scroll. More Life.</p>
          <h1 className="max-w-[14ch] text-5xl font-semibold leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl">
            Your phone is winning. Take the desk back.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#A5AFBD]">
            Nexus Ring is a physical switch for focus. Dock the magnetic totem and your computer
            <em> and</em> phone enter Deep Work, Creative, Meeting, or Break — feeds stripped,
            tools open, mind clear.
          </p>
          <div className="mt-7">
            <EmailCapture />
          </div>
          <p className="mt-4 text-sm text-[#A5AFBD]">
            Or skip the line:{" "}
            <VenomLink href="/reserve#paid" event="reserve_cta_click" source="/" className="font-semibold text-white underline decoration-[#D83A50] decoration-2 underline-offset-4">
              reserve VIP for a refundable $1
            </VenomLink>
          </p>
          <p className="mt-5 text-xs uppercase tracking-[.14em] text-[#A5AFBD]">
            No subscription · 100% local privacy · Android &amp; iOS · Windows, macOS, Linux
          </p>
        </div>
        <FinishPhoto preload />
      </section>

      {/* PROBLEM */}
      <section aria-label="The problem" className="border-t border-[#303A48] py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-5xl font-semibold tracking-tight">6h 38m</p>
            <p className="mt-2 leading-relaxed text-[#A5AFBD]">The average person now spends online every single day. That is 100 days a year.</p>
          </div>
          <div>
            <p className="text-5xl font-semibold tracking-tight">“Skip”</p>
            <p className="mt-2 leading-relaxed text-[#A5AFBD]">You tried screen-time limits and blocker apps. One tap on “skip” and you were back in the feed.</p>
          </div>
          <div>
            <p className="text-5xl font-semibold tracking-tight text-[#EB5268]">Physical</p>
            <p className="mt-2 leading-relaxed text-[#A5AFBD]">Willpower is software. Nexus is hardware — a real object, a real ritual, a switch your hand makes.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-label="How it works" className="border-t border-[#303A48] py-12">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Choose. Dock. Begin.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["1 · Choose your mode", "Four wells, four states of mind. Pick the one your next hour deserves.", "/images/kickstarter/ks-live-modes-demo.gif"],
            ["2 · Dock the totem", "Feel the magnetic click. The light ring answers in your mode’s colour.", "/images/kickstarter/ks-dock-totem-clear-noise.gif"],
            ["3 · Everything switches", "PC and phone sync instantly — feeds stripped, tools open, focus protected.", "/images/kickstarter/ks-live-phone-sync.gif"],
          ].map(([title, text, gif]) => (
            <article key={title} className="overflow-hidden rounded-3xl border border-[#303A48] bg-[#11151C]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={gif} alt={title} loading="lazy" className="aspect-video w-full object-cover" />
              <div className="p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#A5AFBD]">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOUR MODES */}
      <section aria-label="Four modes" className="border-t border-[#303A48] py-12">
        <p className="text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Four modes, four colours</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Your brain has states. Now your desk does too.</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {MODES.map((mode) => (
            <article
              key={mode.name}
              className="rounded-3xl border border-[#303A48] bg-[#11151C] p-6"
              style={{ boxShadow: `inset 0 0 60px ${mode.glow}` }}
            >
              <p className="flex items-center gap-3 font-semibold">
                <span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-full" style={{ background: mode.color, boxShadow: `0 0 16px ${mode.color}` }} />
                {mode.name}
              </p>
              <p className="mt-3 leading-relaxed">{mode.line}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#A5AFBD]">{mode.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FILM */}
      <section aria-label="Watch the film" className="border-t border-[#303A48] py-12">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Watch the film.</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-[#A5AFBD]">Big Tech built a trap for your attention. We built the exit switch.</p>
        <div className="mt-6"><FilmEmbed /></div>
      </section>

      {/* EXPLODED VIEW */}
      <ExplodedView />

      {/* COMPARISON */}
      <section aria-label="Comparison" className="border-t border-[#303A48] py-12">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Why not just an app?</h2>
        <div className="mt-8 overflow-x-auto rounded-3xl border border-[#303A48]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="bg-[#11151C]">
                <th className="p-4 font-semibold"></th>
                <th className="p-4 font-semibold text-[#EB5268]">Nexus Ring</th>
                <th className="p-4 font-semibold">Blocker apps</th>
                <th className="p-4 font-semibold">Phone-only devices</th>
              </tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-[#303A48] [&_td]:p-4 [&_td]:text-[#A5AFBD]">
              <tr><td className="font-semibold text-white">Covers PC + phone together</td><td>Yes — one dock, both switch</td><td>Sometimes</td><td>No — phone only</td></tr>
              <tr><td className="font-semibold text-white">Strips feeds, keeps tutorials</td><td>Yes — surgical</td><td>All or nothing</td><td>All or nothing</td></tr>
              <tr><td className="font-semibold text-white">Physical ritual</td><td>Magnetic totem, four wells</td><td>A tap on “skip”</td><td>A tap</td></tr>
              <tr><td className="font-semibold text-white">Subscription</td><td>Never</td><td>Usually monthly</td><td>—</td></tr>
              <tr><td className="font-semibold text-white">Privacy</td><td>100% local</td><td>Cloud accounts</td><td>Cloud accounts</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* EDITIONS */}
      <section aria-label="Editions and pricing" className="border-t border-[#303A48] py-12">
        <p className="text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Kickstarter editions</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Reserve the price, not just the product.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl border border-[#303A48] bg-[#11151C] p-6">
            <h3 className="font-semibold">Maker Edition</h3>
            <p className="mt-3 text-4xl font-semibold">$79</p>
            <p className="mt-2 text-sm leading-relaxed text-[#A5AFBD]">The same Nexus brain in a 3D-printed body, assembled and ready to dock. Unlimited, all campaign.</p>
          </article>
          <article className="rounded-3xl border border-[#D83A50]/70 bg-[#11151C] p-6" style={{ boxShadow: "0 0 50px rgba(216,58,80,.25)" }}>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#EB5268]">VIP only · 10 units</p>
            <h3 className="mt-1 font-semibold">Founder Edition</h3>
            <p className="mt-3 text-4xl font-semibold">$89 <span className="text-lg text-[#A5AFBD] line-through">$199</span></p>
            <p className="mt-2 text-sm leading-relaxed text-[#A5AFBD]">Numbered CNC aluminium dock + totem, DAY or NIGHT. Private launch-day link for $1 VIPs only.</p>
            <VenomLink href="/reserve#paid" event="vip_cta_click" source="/-editions" className={`${primaryClass} mt-5`}>
              Reserve VIP for $1
            </VenomLink>
          </article>
          <article className="rounded-3xl border border-[#303A48] bg-[#11151C] p-6">
            <h3 className="font-semibold">Founder Edition</h3>
            <p className="mt-3 text-4xl font-semibold">$109</p>
            <p className="mt-2 text-sm leading-relaxed text-[#A5AFBD]">The public launch wave — 100 numbered CNC aluminium units, then $199.</p>
          </article>
        </div>
        <p className="mt-4 text-sm text-[#A5AFBD]">Every edition: lifetime core apps, zero subscriptions. $1 VIP deposit fully refundable anytime.</p>
      </section>

      {/* FOUNDER */}
      <section aria-label="Meet the maker" className="grid items-center gap-8 border-t border-[#303A48] py-12 md:grid-cols-2">
        <Image
          src="/images/kickstarter/ks-desk-prototype-hero.jpg"
          alt="The real Nexus Ring aluminium prototype on the maker’s desk"
          width={1200}
          height={900}
          className="h-auto w-full rounded-3xl border border-[#303A48] object-cover"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Meet the maker</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Built by hand. Tested on my own brain.</h2>
          <p className="mt-4 leading-relaxed text-[#A5AFBD]">
            I’m Naqash Afzal — a Maker World Featured Creator with 100+ published designs. I built Nexus
            because I was losing my own days to the feed, and every app I tried had a “skip” button.
            The aluminium dock in this photo is real: CNC-machined, polished, and running our custom PCB.
          </p>
          <p className="mt-3 leading-relaxed text-[#A5AFBD]">
            No venture theatre, no subscription trap. Just a physical switch that gives you your
            attention back — <span className="text-white">Less Scroll. More Life.</span>
          </p>
          <Link href="/about" className="mt-4 inline-flex text-sm underline underline-offset-4">Read the full story</Link>
        </div>
      </section>

      {/* FAQ */}
      <section aria-label="Frequently asked questions" className="border-t border-[#303A48] py-12">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Questions, answered straight.</h2>
        <div className="mt-8 divide-y divide-[#303A48] rounded-3xl border border-[#303A48] bg-[#11151C]">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="cursor-pointer font-semibold marker:text-[#EB5268]">{q}</summary>
              <p className="mt-2 leading-relaxed text-[#A5AFBD]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section aria-label="Reserve" className="rounded-3xl border border-[#D83A50]/60 bg-[#11151C] p-8 text-center sm:p-12" style={{ boxShadow: "0 0 70px rgba(216,58,80,.20)" }}>
        <h2 className="mx-auto max-w-[20ch] text-3xl font-semibold tracking-tight sm:text-5xl">January 1. Ten VIP units. One switch.</h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[#A5AFBD]">
          Join the free list, or reserve the private $89 Founder link with a refundable $1.
          Either way, your future self says thanks.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <VenomLink href="/reserve#paid" event="vip_cta_click" source="/-final" className={primaryClass}>
            Reserve VIP for $1
          </VenomLink>
          <Link href="/reserve#reserve-form" className="text-sm underline underline-offset-4">Join the free list</Link>
        </div>
      </section>

      {/* STICKY MOBILE CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#303A48] bg-[#080A0E]/95 px-4 py-3 backdrop-blur sm:hidden">
        <VenomLink href="/reserve#paid" event="vip_cta_click" source="/-sticky" className={`${primaryClass} w-full`}>
          Reserve VIP for $1 · Jan 1
        </VenomLink>
      </div>
    </main>
  );
}
