import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FilmEmbed from "@/components/FilmEmbed";
import TaglineReveal from "@/components/TaglineReveal";
export const metadata: Metadata = { title:{absolute:"Nexus Ring | Less Scroll. More Life."}, description:"Nexus is a metal USB-C desk dock with a magnetic totem. Dock it and PC and phone switch into Deep Work, Creative, Meeting or Break. Reserve free for 1 Jan 2027 prelaunch.", alternates:{canonical:"/"} };
const modes=[
["01","Deep Work","#B4233D","#fff","Feeds and Shorts stripped. Search and direct tutorials kept."],
["02","Creative","#6D28D9","#fff","Reference open. Rabbit holes closed. Make the thing."],
["03","Meeting","#22D3EE","#000","Phone quiet. People first. Join with intent."],
["04","Break","#F59E0B","#000","Real rest, then back on purpose."]];
const faqs=[
["Is Nexus a wearable ring?","No. It is a metal USB-C desk dock with a magnetic totem. It sits on your desk, not on your finger."],
["What devices does it work with?","Windows, macOS and Linux on computer, plus Android and iOS on phone."],
["Is reserving free?","Yes. Reserve free with email only. No card and no charge today."],
["What is the $89 price?","Only 10 VIPs get Founder at $89 through a private launch day link. VIP is an optional refundable $1 upgrade after free reservation. Free reservation is for Founder $109, next 100, then $199."],
["What is Maker Edition?","Maker Edition is $79."],
["Is there a subscription?","No. Zero subscriptions. It runs locally."],
["When does it launch?","Kickstarter prelaunch opens 1 January 2027."]];
export default function Home(){return <main id="main" className="w-full overflow-x-clip bg-[#F4F1EA] text-black">
{/* HERO paper editorial */}
<section className="relative px-5 pb-0 pt-28 sm:px-10 lg:pt-36">
<div className="flex flex-wrap justify-between gap-3 border-y-2 border-black py-3 text-xs font-bold uppercase tracking-widest"><span>Kickstarter prelaunch</span><span>1 January 2027</span><span>Reserve free · No card</span></div>
<h1 className="bold-rise mt-8 text-7xl font-bold uppercase leading-none tracking-tight sm:text-8xl lg:text-9xl">Less<br/>scroll.<span className="text-[#B4233D]">*</span><br/><span className="lg:ml-40">More life.</span></h1>
<div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
<p className="text-xl font-medium leading-8 lg:col-span-4">Nexus is a desk gadget that helps you stay focused. Dock the magnetic totem and your computer and phone switch together.</p>
<div className="lg:col-span-3"><Link href="/reserve" className="block bg-black px-6 py-5 text-center text-lg font-bold text-white hover:bg-[#B4233D]">Reserve my spot free →</Link><p className="mt-3 text-sm font-semibold">Founder $109 next 100 · Maker $79</p></div>
<figure className="relative lg:col-span-5 lg:-mb-16 lg:rotate-2"><Image src="/images/launch/nexus-day-desk-render.webp" alt="Nexus metal desk dock with magnetic totem" width={1536} height={1024} preload className="h-auto w-full border-2 border-black object-cover shadow-[16px_16px_0_#000]"/><figcaption className="mt-4 text-xs font-bold uppercase tracking-widest">Metal USB-C desk dock · Not a wearable</figcaption></figure>
</div>
</section>
{/* mode ticker */}
<div aria-hidden className="mt-24 grid grid-cols-2 text-center text-sm font-bold uppercase tracking-widest lg:grid-cols-4">{modes.map(([n,name,c,fg])=><div key={n} className="px-3 py-4" style={{background:c,color:fg}}>{name}</div>)}</div>
{/* tagline black */}
<section className="bg-black px-5 py-24 text-white sm:px-10 lg:py-32"><p className="mb-8 text-xs font-bold uppercase tracking-widest text-[#F59E0B]">The rule</p><TaglineReveal text="Keep the tutorial. Kill the trap. Your desk decides with you."/></section>
{/* mode bands */}
<section aria-label="Four modes">{modes.map(([n,name,c,fg,d])=><article key={n} className="grid gap-4 px-5 py-10 sm:px-10 lg:grid-cols-12 lg:items-center lg:py-14" style={{background:c,color:fg}}><p className="text-5xl font-bold lg:col-span-2">{n}</p><h2 className="text-5xl font-bold uppercase leading-none sm:text-7xl lg:col-span-6">{name}</h2><p className="text-lg font-medium leading-7 lg:col-span-4">{d}</p></article>)}</section>
{/* sticky ritual paper */}
<section className="grid gap-12 px-5 py-24 sm:px-10 lg:grid-cols-2 lg:py-32">
<div className="lg:sticky lg:top-32 lg:self-start"><p className="text-xs font-bold uppercase tracking-widest text-[#B4233D]">The ritual</p><h2 className="mt-4 text-6xl font-bold uppercase leading-none sm:text-8xl">Choose.<br/>Dock.<br/>Begin.</h2><Image src="/images/launch/nexus-day-night-desk.webp" alt="Nexus in Day Silver and Night Obsidian Black" width={1536} height={1024} className="mt-10 h-auto w-full -rotate-1 border-2 border-black object-cover shadow-[12px_12px_0_#B4233D]"/></div>
<div>{[["Choose your mode","Pick Deep Work, Creative, Meeting or Break."],["Dock the totem","One physical ritual. No skip button."],["Everything switches","Computer and phone move together. Windows, macOS, Linux, Android and iOS."]].map(([t,d],i)=><article key={t} className="border-t-2 border-black py-10"><p className="text-7xl font-bold text-[#B4233D]">0{i+1}</p><h3 className="mt-4 text-4xl font-bold">{t}</h3><p className="mt-3 max-w-md text-lg leading-7">{d}</p></article>)}
<Link href="/product" className="mt-4 inline-block border-2 border-black px-6 py-4 font-bold hover:bg-black hover:text-white">See how it works →</Link></div>
</section>
{/* film black asymmetric */}
<section className="grid gap-10 bg-black px-5 py-24 text-white sm:px-10 lg:grid-cols-12 lg:py-32"><div className="lg:col-span-5"><p className="text-xs font-bold uppercase tracking-widest text-[#22D3EE]">The film</p><h2 className="mt-4 text-6xl font-bold uppercase leading-none sm:text-7xl">Watch<br/>the<br/>film.</h2><p className="mt-6 text-lg text-white/70">A short story about taking your attention back.</p></div><div className="lg:col-span-7 lg:translate-y-10"><FilmEmbed/></div></section>
{/* pricing editorial table */}
<section className="px-5 py-24 sm:px-10 lg:py-32"><p className="text-xs font-bold uppercase tracking-widest text-[#B4233D]">Reserve the price, free</p><h2 className="mt-4 text-6xl font-bold uppercase leading-none sm:text-8xl">Pick<br/>your price.</h2>
<div className="mt-14 border-t-2 border-black">
{[["Maker Edition","$79","Same modes. Same ritual.",false],["Founder Edition","$109","Next 100, then $199. Free reservation holds launch access at $109.",true],["VIP Founder","$89","Only 10. Optional refundable $1 upgrade after free reservation.",false]].map(([n,p,d,hot])=><article key={n as string} className={`grid gap-3 border-b-2 border-black py-8 lg:grid-cols-12 lg:items-center ${hot?"bg-[#F59E0B] px-4 sm:px-6":""}`}><h3 className="text-3xl font-bold lg:col-span-4">{n}{hot?<span className="ml-3 bg-black px-2 py-1 align-middle text-xs uppercase tracking-widest text-white">Reserve this</span>:null}</h3><p className="text-7xl font-bold lg:col-span-3">{p}</p><p className="text-lg font-medium lg:col-span-5">{d}</p></article>)}
</div><Link href="/reserve" className="mt-10 block bg-[#B4233D] px-6 py-5 text-center text-lg font-bold text-white hover:bg-black sm:inline-block sm:px-12">Reserve free →</Link></section>
{/* faq paper */}
<section className="border-t-2 border-black px-5 py-24 sm:px-10"><h2 className="text-5xl font-bold uppercase leading-none sm:text-7xl">Questions,<br/>answered straight.</h2><div className="mt-12">{faqs.map(([q,a])=><details key={q} className="border-t border-black py-5"><summary className="cursor-pointer text-xl font-bold">{q}</summary><p className="mt-3 max-w-2xl text-lg leading-7">{a}</p></details>)}</div></section>
{/* final crimson */}
<section className="bg-[#B4233D] px-5 py-24 text-white sm:px-10 lg:py-32"><h2 className="text-6xl font-bold uppercase leading-none sm:text-8xl">Your next<br/>hour deserves<br/>a mode.</h2><Link href="/reserve" className="mt-10 inline-block bg-white px-10 py-5 text-lg font-bold text-black hover:bg-black hover:text-white">Reserve my spot free →</Link><p className="mt-5 font-semibold">No card today · Zero subscriptions · Runs locally</p></section>
<div className="fixed inset-x-0 bottom-0 z-40 bg-black p-3 sm:hidden"><Link href="/reserve" className="flex justify-center bg-[#B4233D] px-3 py-4 font-bold text-white">Reserve free →</Link></div>
</main>}
