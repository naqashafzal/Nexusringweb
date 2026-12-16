"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";

type Finish = "DAY Silver" | "NIGHT Obsidian Black";
type Edition = "Founder Edition" | "Maker Edition";

const finishes: { value: Finish; title: string; detail: string; img: string }[] = [
  { value: "DAY Silver", title: "Day Silver", detail: "Satin silver. Bright desk, clear head.", img: "/images/launch/nexus-day-desk-render.webp" },
  { value: "NIGHT Obsidian Black", title: "Night Obsidian", detail: "Matte black. Low light, deep focus.", img: "/images/launch/nexus-night-desk-render.webp" },
];

const editions: { value: Edition; price: string; was: string; detail: string; badge?: string }[] = [
  { value: "Founder Edition", price: "$109", was: "then $199", detail: "CNC aluminium. Public Founder price $109 for the next 100. $89 is VIP-only — see below.", badge: "Most wanted" },
  { value: "Maker Edition", price: "$79", was: "launch price", detail: "Same modes, same ritual, maker price.", badge: undefined },
];

export default function ReservationFunnel({ checkout }: { checkout: string | null }) {
  const [finish, setFinish] = useState<Finish>("NIGHT Obsidian Black");
  const [edition, setEdition] = useState<Edition>("Founder Edition");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"form" | "working" | "reserved" | "done" | "error">("form");
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (state === "working") return;
    setState("working"); setError("");
    try {
      const response = await fetch("/api/notify", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "reservation", email: email.trim(), tier: edition, finish, price: edition === "Founder Edition" ? "$109 Founder (free reservation)" : "$79", source: "/reserve" }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success !== true) throw new Error(response.status === 429 ? "Too many attempts. Wait a minute and try again." : "We couldn’t save your reservation. Please try again.");
      setState("reserved");
    } catch (failure) {
      setError(failure instanceof Error && failure.message !== "Failed to fetch" ? failure.message : "We couldn’t connect. Please try again.");
      setState("error");
    }
  }

  if (state === "reserved" || state === "done") {
    return (
      <div role="status" className="space-y-5">
        <div className="rounded-3xl border border-emerald-400/40 bg-emerald-400/10 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">✓ You’re in — free</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Your spot is reserved.</h3>
          <p className="mt-3 leading-relaxed text-[#C6CDD8]">{edition} · {finish}. {edition === "Founder Edition" ? "Your free reservation holds launch access at the $109 public Founder price — it does not lock $89." : "Maker Edition is $79."} Nothing charged. We’ll email <strong className="text-white">{email.trim()}</strong> before the Kickstarter prelaunch on <strong className="text-white">1 January 2027</strong>. Pay only on Kickstarter, only if you still want one.</p>
        </div>
        {state === "reserved" ? (
          <div className="rounded-3xl border border-[#D83A50]/60 bg-[#161B24] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#EB5268]">Optional · only 10 spots</p>
            <h3 className="mt-3 text-2xl font-semibold">Want $89 instead of $109?</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A5AFBD]">Only <strong className="text-white">10 VIPs</strong> get Founder at <strong className="text-white">$89</strong>. The optional <strong className="text-white">$1 refundable VIP reservation</strong> guarantees your private launch-day link to that $89 reward. Everyone else pays $109. Refundable anytime.</p>
            {checkout ? (
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href={checkout} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[#b4233d] px-6 py-3 text-sm font-bold text-white hover:bg-[#941d32]">Upgrade for $1 →</a>
                <button type="button" onClick={() => setState("done")} className="min-h-12 flex-1 rounded-full border border-[#303A48] px-6 py-3 text-sm font-semibold hover:border-[#A5AFBD]">No thanks, keep free</button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm text-[#A5AFBD]">VIP upgrade isn’t open yet — your free reservation is saved. We’ll email you if it opens.</p>
                <button type="button" onClick={() => setState("done")} className="min-h-12 w-full rounded-full border border-[#303A48] px-6 py-3 text-sm font-semibold hover:border-[#A5AFBD]">Done — keep my free reservation</button>
              </div>
            )}
          </div>
        ) : <p className="text-center text-sm text-[#A5AFBD]">All set. Less scroll. More life.</p>}
      </div>
    );
  }

  const card = (selected: boolean) => `group relative w-full overflow-hidden rounded-2xl border text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83A50] ${selected ? "border-[#D83A50] ring-2 ring-[#D83A50]/40" : "border-[#303A48] hover:border-[#A5AFBD]"}`;

  return (
    <form onSubmit={submit} className="space-y-6" aria-busy={state === "working"}>
      <fieldset>
        <legend className="text-sm font-bold"><span className="text-[#EB5268]">1</span> · Pick your finish</legend>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {finishes.map((o) => (
            <button key={o.value} type="button" aria-pressed={finish === o.value} onClick={() => setFinish(o.value)} className={card(finish === o.value)}>
              <Image src={o.img} alt={o.title} width={640} height={427} sizes="(max-width:640px) 45vw, 260px" className="aspect-[3/2] w-full object-cover" />
              <span className="block bg-[#0C1016] p-3.5">
                <span className="flex items-center justify-between font-bold">{o.title}{finish === o.value && <span aria-hidden className="text-[#EB5268]">●</span>}</span>
                <span className="mt-1 block text-xs leading-relaxed text-[#A5AFBD]">{o.detail}</span>
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-bold"><span className="text-[#EB5268]">2</span> · Pick your edition</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {editions.map((o) => (
            <button key={o.value} type="button" aria-pressed={edition === o.value} onClick={() => setEdition(o.value)} className={`${card(edition === o.value)} bg-[#0C1016] p-4`}>
              {o.badge && <span className="absolute right-3 top-3 rounded-full bg-[#b4233d] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">{o.badge}</span>}
              <span className="block pr-20 font-bold">{o.value}</span>
              <span className="mt-2 block text-3xl font-semibold tracking-tight">{o.price} <span className="text-sm font-medium text-[#778292]">{o.was}</span></span>
              <span className="mt-1.5 block text-xs leading-relaxed text-[#A5AFBD]">{o.detail}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="reserve-email" className="block text-sm font-bold"><span className="text-[#EB5268]">3</span> · Where do we send your launch link?</label>
        <input id="reserve-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" disabled={state === "working"} className="mt-3 min-h-14 w-full rounded-2xl border border-[#303A48] bg-[#080A0E] px-4 text-base text-[#F5F6F8] placeholder:text-[#687386] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83A50]" />
      </div>

      {error && <p role="alert" className="text-sm text-[#EB5268]">{error}</p>}

      <button type="submit" disabled={state === "working"} className="min-h-14 w-full rounded-full bg-[#b4233d] px-6 py-4 text-base font-bold text-white shadow-[0_12px_40px_rgba(180,35,61,.45)] transition hover:bg-[#941d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83A50] disabled:opacity-70">
        {state === "working" ? "Reserving your spot…" : `Reserve my ${edition === "Founder Edition" ? "$109 Founder" : "$79 Maker"} spot — free →`}
      </button>
      <p className="text-center text-xs leading-relaxed text-[#A5AFBD]">🔒 No card. No charge today. No spam. Pay only on Kickstarter at launch — if you choose to back.</p>
    </form>
  );
}
