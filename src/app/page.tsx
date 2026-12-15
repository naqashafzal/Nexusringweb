import type { Metadata } from "next";
import Link from "next/link";
import { FinishPhoto, primaryClass } from "@/components/LaunchPages";
import ExplodedView from "@/components/ExplodedView";
import VenomLink from "@/components/VenomLink";

const description = "Nexus Ring is a 110 mm desk dock and physical switch for focus. Reserve your spot before the Kickstarter campaign opens.";

export const metadata: Metadata = {
  title: { absolute: "Nexus Ring | A physical switch for focus" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Nexus Ring | A physical switch for focus", description, url: "/", images: ["/images/launch/nexus-night-desk-render.webp"] },
  twitter: { card: "summary_large_image", title: "Nexus Ring | A physical switch for focus", description, images: ["/images/launch/nexus-night-desk-render.webp"] },
};

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
      <section className="grid items-center gap-8 pb-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Nexus Ring / Kickstarter early access</p>
          <h1 className="max-w-[13ch] text-5xl font-semibold leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl">A physical switch for focus.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#A5AFBD]">Dock the magnetic totem to switch your workspace into Deep Work, Creative, Meeting, or Break.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3"><VenomLink href="/reserve#paid" event="reserve_cta_click" source="/" className={primaryClass}>Reserve your spot · $1</VenomLink><Link href="/reserve#reserve-form" className="text-sm underline underline-offset-4">Join the free list</Link></div>
          <p className="mt-3 text-sm text-[#A5AFBD]">See how the refundable $1 launch-day VIP reservation works. Not a Kickstarter pledge or purchase.</p>
        </div>
        <FinishPhoto preload />
      </section>
      <section id="modes" aria-label="Nexus Ring at a glance" className="mb-10 grid scroll-mt-24 gap-y-5 rounded-2xl border border-[#303A48] bg-[#11151C] px-5 py-6 sm:grid-cols-3 sm:gap-5 sm:px-7">
        <div><h2 className="text-sm font-semibold">One physical move</h2><p className="mt-1 text-sm text-[#A5AFBD]">Choose a dock, place the totem, and start your mode.</p></div>
        <div><h2 className="text-sm font-semibold">110 mm desk dock</h2><p className="mt-1 text-sm text-[#A5AFBD]">Wired USB-C. DAY silver and white or NIGHT black.</p></div>
        <div><h2 className="text-sm font-semibold">Four modes, your setup</h2><p className="mt-1 text-sm text-[#A5AFBD]">Configure work apps and supported distraction controls.</p></div>
      </section>
      <ExplodedView />
      <section id="how-it-works" aria-labelledby="choose-dock" className="grid items-center gap-7 border-t border-[#303A48] pt-9 md:grid-cols-2 md:gap-10">
        <div>
          <h2 id="choose-dock" className="text-3xl font-semibold tracking-tight sm:text-4xl">Choose. Dock. Begin.</h2>
          <p className="mt-3 max-w-sm leading-relaxed text-[#A5AFBD]">Place the totem in one of four docks to switch to the workspace you set up for that mode.</p>
          <Link href="/product#finishes" className="mt-4 inline-flex text-sm underline underline-offset-4">Compare DAY and NIGHT</Link>
        </div>
        <FinishPhoto finish="day" />
      </section>
      <div id="rewards" className="mt-8 flex flex-wrap gap-5 text-sm text-[#A5AFBD]"><Link href="/product" className="underline underline-offset-4">Explore finishes and specs</Link><Link href="/research" className="underline underline-offset-4">Read the design research</Link></div>
    </main>
  );
}
