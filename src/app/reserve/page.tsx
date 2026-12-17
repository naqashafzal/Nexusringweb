import Image from "next/image";
import Link from "next/link";
import FilmEmbed from "@/components/FilmEmbed";
import ReservationFunnel from "@/components/ReservationFunnel";
import { paidReservationUrl } from "@/lib/reservation-config";

export const dynamic = "force-dynamic";

const modes = [
  { name: "Deep Work", colour: "Crimson", bg:"#B4233D", fg:"#fff", line: "Feeds stripped. Tutorials kept. One thing, fully." },
  { name: "Creative", colour: "Violet", bg:"#6D28D9", fg:"#fff", line: "Ideas in, noise out. Make the thing." },
  { name: "Meeting", colour: "Cyan", bg:"#22D3EE", fg:"#000", line: "Present. Phone quiet, people first." },
  { name: "Break", colour: "Amber", bg:"#F59E0B", fg:"#000", line: "Real rest. Then back, on purpose." },
];

const faqs = [
  ["Is reserving really free?", "Yes. Email only — no card, no charge, nothing owed. You pay on Kickstarter at launch, only if you choose to back."],
  ["What is Nexus Ring, exactly?", "A metal USB-C desk dock with a magnetic totem — not a wearable, not a health tracker. Dock the totem in a mode well and your PC (Windows, macOS, Linux) and phone (Android and iOS) switch together."],
  ["When does it launch?", "Kickstarter prelaunch opens 1 January 2027. Reserving puts your launch email ahead of the public announcement."],
  ["What does the $1 VIP upgrade do?", "It’s optional, after your free reservation. Only 10 VIPs get Founder at $89, with a private launch-day link. Free reservations are for the $109 public Founder price and do not lock $89. The $1 is refundable on request."],
  ["Subscriptions?", "Zero. It runs locally. Buy the dock, own the ritual."],
];

export default function ReservePage() {
  const checkout = paidReservationUrl(process.env);
  return (
    <main id="main" className="w-full overflow-x-clip bg-[#F4F1EA] text-black">
      <section className="px-5 pt-28 sm:px-10 lg:pt-36">
        <div className="flex flex-wrap justify-between gap-3 border-y-2 border-black py-3 text-xs font-bold uppercase tracking-widest"><span>Free reservation</span><span>Kickstarter prelaunch · 1 Jan 2027</span><span>No card today</span></div>
        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="bold-rise text-7xl font-bold uppercase leading-none tracking-tight sm:text-8xl lg:text-9xl">Claim<br/>your<br/><span className="text-[#B4233D]">spot.</span></h1>
            <p className="mt-8 max-w-xl text-xl font-medium leading-8">Less scroll. More life. Nexus is a metal desk dock that switches your PC and phone into the mode you chose, with one physical ritual.</p>
            <ul className="mt-8 grid max-w-xl gap-0 border-t-2 border-black text-base font-bold sm:grid-cols-2">
              {["Free to reserve, no card","Founder $109 · $89 VIP only (10)","PC + phone, together","100% local · zero subscriptions"].map(t=><li key={t} className="border-b border-black py-4 pr-4">✓ {t}</li>)}
            </ul>
            <figure className="mt-10 lg:-rotate-1"><Image src="/images/launch/nexus-day-desk-render.webp" alt="Nexus metal desk dock with magnetic totem" width={1536} height={1024} preload className="h-auto w-full border-2 border-black object-cover shadow-[14px_14px_0_#000]"/><figcaption className="mt-4 text-xs font-bold uppercase tracking-widest">Day Silver · Night Obsidian Black · Not a wearable</figcaption></figure>
          </div>
          <div id="reserve-form" className="scroll-mt-28 self-start bg-black p-6 text-white shadow-[14px_14px_0_#B4233D] sm:p-8 lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">Reserve free · 30 seconds</p>
            <h2 className="mt-3 text-4xl font-bold uppercase leading-none">Founder $109.<br/>Free today.</h2>
            <p className="mt-4 leading-6 text-white/70">Free reservation is launch access at Founder $109, next 100, then $199. Only 10 VIPs who add the optional $1 get $89.</p>
            <div className="mt-6"><ReservationFunnel checkout={checkout} /></div>
          </div>
        </div>
      </section>
      <section aria-label="Four modes">{modes.map(m=><article key={m.name} className="grid gap-3 px-5 py-8 sm:px-10 lg:grid-cols-12 lg:items-center" style={{background:m.bg,color:m.fg}}><h2 className="text-5xl font-bold uppercase leading-none sm:text-6xl lg:col-span-7">{m.name}</h2><p className="text-lg font-medium lg:col-span-5">{m.line}</p></article>)}</section>
      <section className="grid gap-10 px-5 py-20 sm:px-10 lg:grid-cols-3 lg:py-28">
        {[["01","Reserve free, today","Pick finish and edition, leave your email. No card, no charge, no obligation."],["02","Prelaunch, 1 Jan 2027","Your launch email lands before the public Kickstarter prelaunch page opens."],["03","Back on Kickstarter","Pay there, only if you still want one. Walk away anytime before that."]].map(([n,t,b])=><article key={n} className="border-t-2 border-black pt-6"><p className="text-6xl font-bold text-[#B4233D]">{n}</p><h3 className="mt-4 text-2xl font-bold">{t}</h3><p className="mt-3 text-lg leading-7">{b}</p></article>)}
      </section>
      <section className="grid gap-12 bg-black px-5 py-20 text-white sm:px-10 lg:grid-cols-2 lg:py-28">
        <div><p className="text-xs font-bold uppercase tracking-widest text-[#22D3EE]">The film</p><h2 className="mt-4 text-6xl font-bold uppercase leading-none">Keep the tutorial.<br/>Kill the trap.</h2><div className="mt-8"><FilmEmbed/></div></div>
        <div><p className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">Straight answers</p><h2 className="mt-4 text-5xl font-bold uppercase leading-none">Before you reserve</h2>
          <div className="mt-8">{faqs.map(([q,a])=><details key={q} className="border-t border-white/30 py-5"><summary className="cursor-pointer text-lg font-bold">{q}</summary><p className="mt-3 leading-6 text-white/70">{a}</p></details>)}</div>
          <a href="#reserve-form" className="mt-8 block bg-[#B4233D] px-6 py-5 text-center text-lg font-bold text-white hover:bg-white hover:text-black">Reserve my spot, free →</a>
          <p className="mt-5 text-sm text-white/70"><Link href="/product#finishes" className="underline underline-offset-4">Compare DAY and NIGHT</Link> · <Link href="/support#vip-reservations" className="underline underline-offset-4">Reservation FAQ</Link></p>
        </div>
      </section>
      <div className="fixed inset-x-0 bottom-0 z-40 bg-black p-3 lg:hidden"><a href="#reserve-form" className="flex items-center justify-center bg-[#B4233D] px-6 py-4 font-bold text-white">Reserve free, Founder $109 →</a></div>
      <div aria-hidden className="h-20 lg:hidden" />
    </main>
  );
}
