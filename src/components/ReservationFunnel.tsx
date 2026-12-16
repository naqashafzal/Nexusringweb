"use client";

import { useState, type FormEvent } from "react";

type Finish = "DAY Silver" | "NIGHT Obsidian Black";
type Edition = "Founder Edition" | "Maker Edition";

const finishes: { value: Finish; title: string; detail: string; swatch: string }[] = [
  { value: "DAY Silver", title: "Day Silver", detail: "Satin silver + white base", swatch: "bg-gradient-to-br from-zinc-100 to-zinc-400" },
  { value: "NIGHT Obsidian Black", title: "Night Obsidian Black", detail: "Matte black, low-light desk", swatch: "bg-gradient-to-br from-zinc-700 to-black" },
];

const editions: { value: Edition; price: string; detail: string }[] = [
  { value: "Founder Edition", price: "$89 early bird", detail: "CNC aluminium Founder Edition. $109 after the first wave, $199 later." },
  { value: "Maker Edition", price: "$79", detail: "Maker Edition at launch. Same modes, same ritual." },
];

export default function ReservationFunnel({ checkout }: { checkout: string | null }) {
  const [finish, setFinish] = useState<Finish>("DAY Silver");
  const [edition, setEdition] = useState<Edition>("Founder Edition");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"form" | "working" | "reserved" | "done" | "error">("form");
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (state === "working") return;
    setState("working");
    setError("");
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "reservation",
          email: email.trim(),
          tier: edition,
          finish,
          price: edition === "Founder Edition" ? "$89 early bird" : "$79",
          source: "/reserve",
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success !== true) {
        throw new Error(response.status === 429 ? "Too many attempts. Wait a minute and try again." : "We couldn’t save your reservation. Please try again.");
      }
      setState("reserved");
    } catch (failure) {
      setError(failure instanceof Error && failure.message !== "Failed to fetch" ? failure.message : "We couldn’t connect. Please try again.");
      setState("error");
    }
  }

  if (state === "reserved" || state === "done") {
    return (
      <div role="status" className="space-y-6">
        <div className="rounded-2xl border border-emerald-400/40 bg-emerald-400/10 p-6">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-emerald-300">Reservation confirmed — free</p>
          <h3 className="mt-2 text-3xl font-semibold">You’re reserved.</h3>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
            <div><dt className="text-[#A5AFBD]">Finish</dt><dd className="mt-1 font-semibold">{finish}</dd></div>
            <div><dt className="text-[#A5AFBD]">Edition</dt><dd className="mt-1 font-semibold">{edition}</dd></div>
            <div><dt className="text-[#A5AFBD]">Email</dt><dd className="mt-1 break-all font-semibold">{email.trim()}</dd></div>
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-[#C6CDD8]">
            Nothing was charged. We’ll email you before the Kickstarter prelaunch on <strong className="text-white">1 January 2027</strong> with your launch link. You only pay on Kickstarter, if you choose to back.
          </p>
        </div>

        {state === "reserved" ? (
          <div className="rounded-2xl border border-[#D83A50]/60 bg-[#161B24] p-6">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#EB5268]">Optional upgrade</p>
            <h3 className="mt-2 text-2xl font-semibold">Want the private $89 Founder link?</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A5AFBD]">
              Only 10 Founder rewards are set aside at $89. A <strong className="text-white">$1 refundable VIP deposit</strong> gets you the private launch-day link to that reward. Refundable on request, or if you pledge at launch. It does not guarantee a unit — Kickstarter still decides.
            </p>
            {checkout ? (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href={checkout} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#b4233d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#941d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83A50]">
                  Upgrade for $1 on Stripe
                </a>
                <button type="button" onClick={() => setState("done")} className="min-h-12 rounded-full border border-[#303A48] px-6 py-3 text-sm font-semibold hover:border-[#A5AFBD]">
                  No thanks, keep my free reservation
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <p role="status" className="text-sm text-[#A5AFBD]">VIP upgrade isn’t open yet — your free reservation is already saved, and we’ll email you if it opens.</p>
                <button type="button" onClick={() => setState("done")} className="min-h-12 rounded-full border border-[#303A48] px-6 py-3 text-sm font-semibold hover:border-[#A5AFBD]">
                  Done — keep my free reservation
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-[#A5AFBD]">All set. Less scroll. More life.</p>
        )}
      </div>
    );
  }

  const card = (selected: boolean) =>
    `w-full rounded-2xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83A50] ${selected ? "border-[#D83A50] bg-[#1A1418]" : "border-[#303A48] bg-[#0C1016] hover:border-[#A5AFBD]"}`;

  return (
    <form onSubmit={submit} className="space-y-7" aria-busy={state === "working"}>
      <fieldset>
        <legend className="text-sm font-semibold"><span className="text-[#EB5268]">Step 1</span> · Choose your finish</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {finishes.map((option) => (
            <button key={option.value} type="button" aria-pressed={finish === option.value} onClick={() => setFinish(option.value)} className={card(finish === option.value)}>
              <span aria-hidden="true" className={`block h-10 w-10 rounded-full border border-white/20 ${option.swatch}`} />
              <span className="mt-3 block font-semibold">{option.title}</span>
              <span className="mt-1 block text-sm text-[#A5AFBD]">{option.detail}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold"><span className="text-[#EB5268]">Step 2</span> · Choose your edition</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {editions.map((option) => (
            <button key={option.value} type="button" aria-pressed={edition === option.value} onClick={() => setEdition(option.value)} className={card(edition === option.value)}>
              <span className="block font-semibold">{option.value}</span>
              <span className="mt-1 block text-lg font-semibold text-white">{option.price}</span>
              <span className="mt-1 block text-sm leading-relaxed text-[#A5AFBD]">{option.detail}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="reserve-email" className="block text-sm font-semibold"><span className="text-[#EB5268]">Step 3</span> · Your email</label>
        <input
          id="reserve-email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          disabled={state === "working"}
          className="mt-3 min-h-12 w-full rounded-xl border border-[#303A48] bg-[#080A0E] px-4 text-[#F5F6F8] placeholder:text-[#687386] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83A50]"
        />
      </div>

      {error && <p role="alert" className="text-sm text-[#EB5268]">{error}</p>}

      <button type="submit" disabled={state === "working"} className="min-h-12 w-full rounded-full bg-[#b4233d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#941d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83A50] disabled:opacity-70">
        {state === "working" ? "Reserving…" : "Reserve free — no payment"}
      </button>
      <p className="text-center text-sm text-[#A5AFBD]">No card. No charge. Pay only on Kickstarter at launch, if you choose to back.</p>
    </form>
  );
}
