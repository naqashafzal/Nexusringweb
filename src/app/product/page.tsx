import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinishPhoto, PrimaryLink } from "@/components/LaunchPages";

export const metadata: Metadata = { title: "Product", description: "Explore Nexus Ring’s DAY and NIGHT finishes and four configurable modes.", alternates: { canonical: "/product" } };
const modes = [
  ["Deep Work", "Start your focus setup and keep selected distractions out."],
  ["Creative", "Open your tools and make room to explore."],
  ["Meeting", "Switch to your communication setup."],
  ["Break", "Step away with a deliberate stopping point."],
];

export default function ProductPage() {
  return <main id="main" className="mx-auto w-full max-w-5xl bg-[#F4F1EA] text-black px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
    <h1 className="text-5xl font-semibold tracking-tight">Meet Nexus Ring.</h1>
    <p className="mt-4 max-w-xl text-lg text-black/70">A 110 mm USB-C desk dock with a magnetic totem. Not a wearable.</p>
    <div id="finishes" className="mt-8 grid scroll-mt-24 gap-4 sm:grid-cols-2">
      <FinishPhoto finish="day" />
      <FinishPhoto finish="night" />
    </div>
    <details className="mt-5 rounded-[4px] border border-[#303A48] p-4">
      <summary className="cursor-pointer font-semibold">See exact CAD views</summary>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
      {[
        { id: "day", title: "DAY", description: "Satin silver aluminium lid and matching center plate, with white plastic bases." },
        { id: "night", title: "NIGHT", description: "Matte black finish and black plastic bases." },
      ].map(({ id, title, description }) => <figure key={id} className="overflow-hidden rounded-[4px] border border-[#303A48] bg-[#11151C]">
        <Image src={id === "night" ? "/images/campaign/02-deep-work-night.svg" : "/images/campaign/01-deep-work-day.svg"} width={1350} height={1012} sizes="(min-width: 800px) 450px, 95vw" alt={title + " exact 110 mm Fusion reference with the totem docked"} className="h-auto w-full" />
        <figcaption className="px-5 py-4 text-sm text-black/70"><strong className="text-white">{title}</strong> · {description} Exact CAD view.</figcaption>
      </figure>)}
      </div>
    </details>
    <section id="modes" className="mt-12 scroll-mt-24"><h2 className="text-3xl font-semibold">Four modes.</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{modes.map(([name, copy]) => <li key={name} className="rounded-[4px] border border-[#303A48] bg-[#11151C] p-5"><h3 className="text-lg font-semibold">{name}</h3><p className="mt-1 text-sm text-black/70">{copy}</p></li>)}</ul></section>
    <div className="mt-8 flex flex-wrap gap-5 text-sm"><Link className="underline underline-offset-4" href="/hardware">Hardware specs</Link><Link className="underline underline-offset-4" href="/software">Companion software</Link><Link className="underline underline-offset-4" href="/support">Compatibility</Link></div>
    <div className="mt-9"><PrimaryLink href="/reserve">Join the free waitlist</PrimaryLink></div>
  </main>;
}
