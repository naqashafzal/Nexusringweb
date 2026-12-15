import Link from "next/link";
import type { ReactNode } from "react";

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#b4233d] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83A50]">{children}</Link>;
}

export function DockingDemo() {
  return (
    <section id="how-it-works" aria-labelledby="docking-demo" className="grid scroll-mt-24 items-center gap-6 border-t border-[#303A48] pt-9 md:grid-cols-[0.65fr_1fr] md:gap-12">
      <div><p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-[#A5AFBD]">Prototype demo</p><h2 id="docking-demo" className="text-3xl font-semibold tracking-tight sm:text-4xl">Choose. Dock. Begin.</h2><p className="mt-3 max-w-sm leading-relaxed text-[#A5AFBD]">The dock detects the totem, and the Windows prototype switches to the configured mode.</p></div>
      <video controls playsInline preload="none" aria-label="Silent recording of the Nexus Ring prototype switching modes" poster="/images/kickstarter/ks-desk-prototype-hero.jpg" className="aspect-video w-full rounded-2xl border border-[#303A48] bg-black"><source src="/media/nexus-prototype-dock.mp4" type="video/mp4" />Your browser cannot play this prototype clip.</video>
    </section>
  );
}
