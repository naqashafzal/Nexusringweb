import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PrimaryLink } from "@/components/LaunchPages";

export const metadata: Metadata = { title: "Product", description: "Explore Nexus Ring’s DAY and NIGHT finishes and four configurable modes.", alternates: { canonical: "/product" } };
const modes = [
  ["Deep Work", "Start your focus setup and keep selected distractions out."],
  ["Creative", "Open your tools and make room to explore."],
  ["Meeting", "Switch to your communication setup."],
  ["Break", "Step away with a deliberate stopping point."],
];

export default function ProductPage() {
  return <main id="main" className="mx-auto w-full max-w-5xl px-5 pt-28 pb-16 sm:px-10 sm:pt-36">
    <h1 className="text-5xl font-semibold tracking-tight">Meet Nexus Ring.</h1>
    <p className="mt-4 max-w-xl text-lg text-[#A5AFBD]">A 110 mm USB-C desk dock with a magnetic totem. Not a wearable.</p>
    <figure id="finishes" className="mt-8 scroll-mt-24 overflow-hidden rounded-3xl border border-[#303A48] bg-[#11151C]">
      <Image src="/images/kickstarter/ks-less-scroll-more-life.jpg" width={1024} height={576} sizes="(min-width: 800px) 900px, 95vw" alt="Concept visualization of the DAY silver and NIGHT black finishes" className="h-auto w-full" />
      <figcaption className="px-4 py-3 text-sm text-[#A5AFBD]">Finish concepts: DAY silver aluminium with a white plastic base. NIGHT matte black with a black plastic base. Matching totems.</figcaption>
    </figure>
    <section id="modes" className="mt-12 scroll-mt-24"><h2 className="text-3xl font-semibold">Four modes.</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{modes.map(([name, copy]) => <li key={name} className="rounded-2xl border border-[#303A48] bg-[#11151C] p-5"><h3 className="text-lg font-semibold">{name}</h3><p className="mt-1 text-sm text-[#A5AFBD]">{copy}</p></li>)}</ul></section>
    <div className="mt-8 flex flex-wrap gap-5 text-sm"><Link className="underline underline-offset-4" href="/hardware">Hardware specs</Link><Link className="underline underline-offset-4" href="/software">Companion software</Link><Link className="underline underline-offset-4" href="/support">Compatibility</Link></div>
    <div className="mt-9"><PrimaryLink href="/reserve">Join the free waitlist</PrimaryLink></div>
  </main>;
}
