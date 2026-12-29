import type { Metadata } from "next";
import Link from "next/link";
import FilmEmbed from "@/components/FilmEmbed";
import Journey3D from "@/components/Journey3DClient";
export const metadata: Metadata = { title:{absolute:"Nexus Ring | Less Scroll. More Life."}, description:"Nexus is a metal USB-C desk dock with a magnetic totem. Dock it and PC and phone switch into Deep Work, Creative, Meeting or Break. Now live on Kickstarter — back Nexus Ring today.", alternates:{canonical:"/"} };
const modes=[
["01","Deep Work","#B4233D","Feeds and Shorts stripped. Search and direct tutorials kept."],
["02","Creative","#6D28D9","Reference open. Rabbit holes closed. Make the thing."],
["03","Meeting","#0E7490","Phone quiet. People first. Join with intent."],
["04","Break","#B45309","Real rest, then back on purpose."]];
const faqs=[
["Is Nexus a wearable ring?","No. It is a metal USB-C desk dock with a magnetic totem. It sits on your desk, not on your finger."],
["What devices does it work with?","Windows, macOS and Linux on computer, plus Android and iOS on phone."],
["How do I get Nexus Ring?","Back the campaign on Kickstarter. Choose Maker $79, Early Bird Founder $89, Kickstarter Special $109 or Founder $199."],
["What is the $89 price?","Early Bird Founder at $89, limited to the first 10 backers on Kickstarter. Then Kickstarter Special $109 for the next 100, then $199."],
["What is Maker Edition?","Maker Edition is $79."],
["Is there a subscription?","No. Zero subscriptions. It runs locally."],
["When does it launch?","Nexus Ring is live on Kickstarter now. Estimated hardware delivery is July 2027."]];
const Poster=({src,alt,className=""}:{src:string;alt:string;className?:string})=>(<img src={src} alt={alt} width={1344} height={756} loading="lazy" decoding="async" className={`h-auto w-full rounded-[4px] object-cover ${className}`}/>);
export default function Home(){return <main id="main" className="nx-paper w-full overflow-x-clip bg-[#F3EFE7] text-[#16140F]">
<Journey3D/>
<section aria-label="Nexus campaign poster" className="bg-[#0B0B0D]"><div className="nx-wrap py-10 lg:py-14"><Poster src="/images/campaign-posters/nb01-hero-less-scroll.svg" alt="Less Scroll. More Life. Nexus metal desk dock with magnetic totem in Deep Work mode"/></div></section>
<section className="nx-wrap py-20 lg:py-28" aria-label="Four modes">
<p className="nx-label">Four modes, one physical choice</p>
<h2 className="nx-h mt-4 max-w-3xl text-5xl sm:text-7xl">Keep the tutorial. Kill the trap.</h2>
<p className="nx-muted mt-6 max-w-xl text-lg leading-8 text-[#5C574C]">Dock the totem in a slot. Your computer and phone follow the same rule, so willpower is not doing all the work.</p>
<div className="mt-14 border-t border-black/15">
{modes.map(([n,name,c,d])=><article key={n} className="nx-line grid gap-3 border-b border-black/15 py-8 sm:grid-cols-12 sm:items-baseline"><p className="text-sm font-semibold sm:col-span-1" style={{color:c}}>{n}</p><h3 className="text-3xl font-semibold tracking-tight sm:col-span-4">{name}</h3><p className="nx-muted text-lg leading-7 text-[#5C574C] sm:col-span-7">{d}</p></article>)}
<div className="mt-14 grid gap-6 lg:grid-cols-2"><Poster src="/images/campaign-posters/nb02-stop-fighting-algorithms.svg" alt="Stop fighting algorithms with willpower. Day Silver Nexus dock on a bright desk"/><Poster src="/images/campaign-posters/nb06-shield-rabbit-hole.svg" alt="Keep the work. Kill the rabbit hole. Nexus Shield blocks distractions on laptop and phone"/></div></div></section>
<section className="nx-wrap grid gap-12 pb-20 lg:grid-cols-2 lg:pb-28">
<div className="lg:sticky lg:top-28 lg:self-start"><p className="nx-label">The ritual</p><h2 className="nx-h mt-4 text-5xl sm:text-7xl">Choose.<br/>Dock.<br/>Begin.</h2>
<Poster src="/images/campaign-posters/nb03-choose-dock-begin.svg" alt="Choose. Dock. Begin. Three steps: choose your mode, dock the totem, workspace transforms" className="mt-10"/></div>
<div>{[["Choose your mode","Pick Deep Work, Creative, Meeting or Break."],["Dock the totem","One physical ritual. No skip button."],["Everything switches","Computer and phone move together. Windows, macOS, Linux, Android and iOS."]].map(([t,d],i)=><article key={t} className="nx-line border-t border-black/15 py-10"><p className="text-sm font-semibold text-[#B4233D]">Step {i+1}</p><h3 className="mt-3 text-3xl font-semibold tracking-tight">{t}</h3><p className="nx-muted mt-3 max-w-md text-lg leading-8 text-[#5C574C]">{d}</p></article>)}
<Link href="/product" className="nx-btn mt-4">See how it works</Link></div>
</section>
<section className="bg-[#0B0B0D] py-20 text-white lg:py-28"><div className="nx-wrap grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><p className="text-sm font-semibold text-[#E8B34B]">The film</p><h2 className="nx-h mt-4 text-5xl sm:text-6xl">Taking your attention back.</h2><p className="mt-6 text-lg leading-8 text-white/65">A short story about the hour the feed usually takes.</p></div><div className="lg:col-span-8"><FilmEmbed/></div></div></section>
<section className="nx-wrap py-20 lg:py-28" aria-label="Desk, phone and hardware"><p className="nx-label">One routine, every screen</p><h2 className="nx-h mt-4 max-w-3xl text-5xl sm:text-7xl">Desk and phone. Same rule.</h2><div className="mt-14 grid gap-6 lg:grid-cols-2"><Poster src="/images/campaign-posters/nb07-desk-phone-ecosystem.svg" alt="Desk plus phone, one unified routine. Nexus companion apps on laptop and phone with zero monthly subscription"/><Poster src="/images/campaign-posters/nb08-exploded-engineering.svg" alt="Built like an instrument. Exploded view of Nexus CNC aluminium shell, LED ring, custom PCB and magnetic totem"/></div><Poster src="/images/campaign-posters/nb09-night-day-finishes.svg" alt="Choose your desk aesthetic. Nexus Night Edition in dark graphite and Day Silver in satin aluminium" className="mt-6"/></section>
<section className="nx-wrap border-t border-black/15 py-20 lg:py-28"><p className="nx-label">Live now on Kickstarter</p><h2 className="nx-h mt-4 text-5xl sm:text-7xl">Pick your price.</h2><Poster src="/images/campaign-posters/nb10-pricing-79-maker.svg" alt="Buy the hardware. Own the focus. $79 Maker Edition, $89 Early Bird, $109 Kickstarter Special, $199 Founder. Zero subscriptions" className="mt-12"/>
<div className="mt-14 border-t border-black/15">
{[["Maker Edition","$79","Same modes. Same ritual.",false],["Founder Edition","$109","Kickstarter Special — next 100 backers, then $199.",true],["Early Bird Founder","$89","First 10 backers only, live on Kickstarter now.",false]].map(([n,p,d,hot])=><article key={n as string} className={`nx-line grid gap-3 border-b border-black/15 py-8 lg:grid-cols-12 lg:items-center ${hot?"rounded-[4px] bg-[#16140F] px-5 text-white sm:px-7":""}`}><h3 className="text-2xl font-semibold lg:col-span-4">{n}{hot?<span className="ml-3 rounded-full bg-[#B4233D] px-3 py-1 align-middle text-xs font-semibold text-white">Founder wave</span>:null}</h3><p className="text-6xl font-semibold tracking-tight lg:col-span-3">{p}</p><p className={`text-lg leading-7 lg:col-span-5 ${hot?"text-white/70":"text-[#5C574C]"}`}>{d}</p></article>)}
</div><Link href="https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions" className="nx-btn mt-10">Back on Kickstarter</Link></section>
<section className="nx-wrap border-t border-black/15 py-20"><h2 className="nx-h text-5xl sm:text-6xl">Questions, answered straight.</h2><div className="mt-10 max-w-3xl">{faqs.map(([q,a])=><details key={q} className="nx-line border-t border-black/15 py-5"><summary className="cursor-pointer text-lg font-semibold">{q}</summary><p className="nx-muted mt-3 text-lg leading-8 text-[#5C574C]">{a}</p></details>)}</div></section>
<section className="bg-[#B4233D] py-20 text-white lg:py-28"><div className="nx-wrap"><h2 className="nx-h max-w-3xl text-5xl sm:text-7xl">Your next hour deserves a mode.</h2><Link href="https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions" className="nx-btn nx-btn-light mt-10">Back Nexus Ring on Kickstarter</Link><p className="mt-5 font-medium text-white/80">Live on Kickstarter now. Zero subscriptions. Runs locally.</p></div></section>
<div aria-hidden className="h-20 sm:hidden"></div><div className="fixed inset-x-0 bottom-0 z-40 bg-[#0B0B0D] p-3 sm:hidden"><Link href="https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions" className="flex min-h-[52px] items-center justify-center rounded-full bg-[#B4233D] font-semibold text-white">Back on Kickstarter</Link></div>
</main>}
