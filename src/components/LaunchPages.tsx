import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const primaryClass = "inline-flex min-h-12 items-center justify-center rounded-full bg-[#b4233d] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83A50]";

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className={primaryClass}>{children}</Link>;
}

export function FinishPhoto({ finish = "night", preload = false }: { finish?: "day" | "night"; preload?: boolean }) {
  const day = finish === "day";
  return <figure className="overflow-hidden rounded-[4px] border border-[#303A48] bg-[#11151C]">
    <Image width={1536} height={1024} preload={preload} sizes="(min-width: 1024px) 56vw, 95vw" className="h-auto w-full" src={day ? "/images/launch/nexus-day-desk-render.webp" : "/images/launch/nexus-night-desk-render.webp"} alt={day ? "DAY Nexus Ring in satin silver with a white base on an oak desk" : "NIGHT matte-black Nexus Ring with its totem docked on a walnut desk"} />
    <figcaption className="flex flex-wrap justify-between gap-2 px-5 py-3 text-xs text-[#A5AFBD]"><span>{day ? "DAY · Satin silver + white" : "NIGHT · Matte black"}</span><span>110 mm · Design render</span></figcaption>
  </figure>;
}

export function DockingDemo() {
  return (
    <section id="prototype-demo" aria-labelledby="docking-demo" className="grid scroll-mt-24 items-center gap-6 border-t border-[#303A48] pt-9 md:grid-cols-[0.65fr_1fr] md:gap-12">
      <div><p className="mb-3 text-xs font-semibold font-semibold tracking-normal text-[#A5AFBD]">Real prototype demo</p><h2 id="docking-demo" className="text-3xl font-semibold tracking-tight sm:text-4xl">Choose. Dock. Begin.</h2><p className="mt-3 max-w-sm leading-relaxed text-[#A5AFBD]">See the actual device trigger mode changes in the Windows prototype.</p></div>
      <video controls playsInline preload="none" aria-label="Silent recording of the Nexus Ring prototype switching modes" poster="/images/kickstarter/ks-desk-prototype-hero.jpg" className="aspect-video w-full rounded-[4px] border border-[#303A48] bg-black"><source src="/media/nexus-prototype-dock.mp4" type="video/mp4" />Your browser cannot play this prototype clip.</video>
    </section>
  );
}
