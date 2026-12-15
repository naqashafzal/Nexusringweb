import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DockingDemo, PrimaryLink } from "@/components/LaunchPages";

const description = "Nexus Ring is a physical switch for focus. Dock the magnetic totem to switch modes. Join the free early-access waitlist.";

export const metadata: Metadata = {
  title: { absolute: "Nexus Ring | A physical switch for focus" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Nexus Ring | A physical switch for focus", description, url: "/", images: ["/images/kickstarter/ks-desk-prototype-hero.jpg"] },
  twitter: { card: "summary_large_image", title: "Nexus Ring | A physical switch for focus", description, images: ["/images/kickstarter/ks-desk-prototype-hero.jpg"] },
};

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
      <section className="grid items-center gap-8 pb-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:pb-24">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.20em] text-[#A5AFBD]">Nexus Ring / Early access</p>
          <h1 className="max-w-[13ch] text-5xl font-semibold leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl">A physical switch for focus.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#A5AFBD]">Dock the magnetic totem to change modes. Lift it when you’re done.</p>
          <div className="mt-7"><PrimaryLink href="/reserve">Join the free waitlist</PrimaryLink></div>
          <p className="mt-3 text-sm text-[#A5AFBD]">No payment. Get notified when reservations open.</p>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-[#303A48] bg-[#11151C]">
          <Image width={680} height={383} preload sizes="(min-width: 1024px) 54vw, 95vw" className="h-auto w-full" src="/images/kickstarter/ks-desk-prototype-hero.jpg" alt="Working Nexus Ring prototype with the magnetic totem docked and the center ring lit red" />
          <figcaption className="flex flex-wrap justify-between gap-2 px-5 py-3 text-xs text-[#A5AFBD]"><span>Working prototype</span><Link href="/product#finishes" className="underline underline-offset-4">See DAY and NIGHT</Link></figcaption>
        </figure>
      </section>
      <DockingDemo />
      <div id="modes" className="pt-8 text-sm text-[#A5AFBD]"><Link href="/product#modes" className="underline underline-offset-4">Explore all four modes</Link><span id="rewards" /></div>
    </main>
  );
}
