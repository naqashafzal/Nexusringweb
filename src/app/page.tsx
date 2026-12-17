import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FilmEmbed from "@/components/FilmEmbed";
import TaglineReveal from "@/components/TaglineReveal";
export const metadata: Metadata = { title:{absolute:"Nexus Ring | Less Scroll. More Life."}, description:"Nexus is a metal USB-C desk dock with a magnetic totem. Dock it and PC and phone switch into Deep Work, Creative, Meeting or Break. Reserve free for 1 Jan 2027 prelaunch.", alternates:{canonical:"/"} };
const modes=[
["Deep Work","#D83A50","Feeds and Shorts stripped. Search and direct tutorials kept."],
["Creative","#8B5CF6","Reference open. Rabbit holes closed. Make the thing."],
["Meeting","#22D3EE","Phone quiet. People first. Join with intent."],
["Break","#F59E0B","Real rest, then back on purpose."]];
const faqs=[
["Is Nexus a wearable ring?","No. It is a metal USB-C desk dock with a magnetic totem. It sits on your desk, not on your finger."],
["What devices does it work with?","Windows, macOS and Linux on computer, plus Android and iOS on phone."],
["Is reserving free?","Yes. Reserve free with email only. No card and no charge today."],
["What is the $89 price?","Only 10 VIPs get Founder at $89 through a private launch day link. VIP is an optional refundable $1 upgrade after free reservation. Free reservation is for Founder $109, next 100, then $199."],
["What is Maker Edition?","Maker Edition is $79."],
["Is there a subscription?","No. Zero subscriptions. It runs locally."],
["When does it launch?","Kickstarter prelaunch opens 1 January 2027."]];
export default function Home(){return <main id="main" className="mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8">
<section className="grid items-center gap-12 lg:grid-cols-2">
<div><p className="text-sm font-semibold text-[#EB5268]">Kickstarter prelaunch · 1 January 2027</p>
<h1 className="hero-heading mt-4 max-w-[680px] text-5xl font-semibold leading-none sm:text-6xl">Less scroll.<br/>More life.</h1>
<p className="mt-6 max-w-[680px] text-lg leading-7 text-[#A5AFBD]">Nexus is a desk gadget that helps you stay focused. Dock the magnetic totem and your computer and phone switch together into Deep Work, Creative, Meeting or Break.</p>
<div className="mt-8 flex flex-wrap gap-3"><Link href="/reserve" className="rounded-lg bg-[#D83A50] px-3 py-2 text-base font-semibold text-white hover:bg-[#EB5268]">Reserve my spot free</Link><Link href="/product" className="rounded-lg border border-[#313131] bg-[#181818] px-3 py-2 text-base font-semibold">See how it works</Link></div>
<p className="mt-4 text-sm text-[#A5AFBD]">Free reservation · Founder $109 next 100 · Maker $79 · No card today</p>
<div className="mt-6 flex flex-wrap gap-2">{modes.map(([n,c])=><span key={n} className="inline-flex items-center gap-2 rounded-full border border-[#313131] bg-[#181818] px-3 py-2 text-xs font-semibold"><span className="h-2 w-2 rounded-full" style={{background:c}}/>{n}</span>)}</div></div>
<Image src="/images/launch/nexus-night-desk-render.webp" alt="Nexus metal desk dock with magnetic totem" width={1536} height={1024} preload className="h-auto w-full rounded-2xl border border-[#313131] object-cover"/>
</section>
<section className="py-24"><TaglineReveal text="Keep the tutorial. Kill the trap. Your desk decides with you."/></section>
<section className="grid gap-4 sm:grid-cols-2">{modes.map(([n,c,d])=><article key={n} className="rounded-2xl border border-[#313131] bg-[#181818] p-6"><span className="block h-3 w-3 rounded-full" style={{background:c}}/><h2 className="mt-4 text-2xl font-semibold">{n}</h2><p className="mt-2 leading-6 text-[#A5AFBD]">{d}</p></article>)}</section>
<section className="py-20"><h2 className="text-4xl font-semibold sm:text-5xl">Choose. Dock. Begin.</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{[["Choose your mode","Pick Deep Work, Creative, Meeting or Break."],["Dock the totem","One physical ritual. No skip button."],["Everything switches","Computer and phone move together."]].map(([t,d],i)=><article key={t} className="rounded-2xl border border-[#313131] bg-[#181818] p-6"><p className="text-sm font-semibold text-[#EB5268]">Step {i+1}</p><h3 className="mt-2 text-xl font-semibold">{t}</h3><p className="mt-2 text-[#A5AFBD]">{d}</p></article>)}</div></section>
<section className="grid items-center gap-8 rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:p-8 lg:grid-cols-2"><div><h2 className="text-4xl font-semibold">Watch the film</h2><p className="mt-3 text-[#A5AFBD]">A short story about taking your attention back.</p></div><FilmEmbed/></section>
<section className="py-20"><h2 className="text-4xl font-semibold sm:text-5xl">Reserve the price, free.</h2><div className="mt-8 grid gap-4 md:grid-cols-3">
<article className="rounded-2xl border border-[#313131] bg-[#181818] p-6"><h3 className="font-semibold">Maker Edition</h3><p className="mt-3 text-4xl font-semibold">$79</p><p className="mt-2 text-sm text-[#A5AFBD]">Same modes. Same ritual.</p></article>
<article className="rounded-2xl border border-[#D83A50] bg-[#181818] p-6"><h3 className="font-semibold">Founder Edition</h3><p className="mt-3 text-4xl font-semibold">$109</p><p className="mt-2 text-sm text-[#A5AFBD]">Next 100, then $199. Free reservation holds launch access at $109.</p></article>
<article className="rounded-2xl border border-[#313131] bg-[#181818] p-6"><h3 className="font-semibold">VIP Founder</h3><p className="mt-3 text-4xl font-semibold">$89</p><p className="mt-2 text-sm text-[#A5AFBD]">Only 10. Optional refundable $1 upgrade after free reservation.</p></article></div>
<Link href="/reserve" className="mt-8 inline-flex rounded-lg bg-[#D83A50] px-3 py-2 font-semibold text-white">Reserve free</Link></section>
<section className="border-t border-[#313131] py-16"><h2 className="text-4xl font-semibold">Questions, answered straight.</h2><div className="mt-8 divide-y divide-[#313131] rounded-2xl border border-[#313131] bg-[#181818]">{faqs.map(([q,a])=><details key={q} className="p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-[#A5AFBD]">{a}</p></details>)}</div></section>
<section className="rounded-2xl border border-[#313131] bg-[#181818] p-8 text-center"><h2 className="mx-auto max-w-[680px] text-4xl font-semibold sm:text-5xl">Your next hour deserves a mode.</h2><Link href="/reserve" className="mt-6 inline-flex rounded-lg bg-[#D83A50] px-3 py-2 font-semibold text-white">Reserve my spot free</Link></section>
<div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#313131] bg-black p-3 sm:hidden"><Link href="/reserve" className="flex justify-center rounded-lg bg-[#D83A50] px-3 py-3 font-semibold text-white">Reserve free</Link></div>
</main>}
