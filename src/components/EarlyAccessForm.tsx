"use client";

import { useState, type FormEvent } from "react";

export default function EarlyAccessForm() {
  const [state, setState] = useState<"idle" | "working" | "done" | "error">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "working" || state === "done") return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const finish = String(form.get("finish") ?? "");
    setState("working");
    setError("");
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "free", email, tier: "Early access", finish: finish || null, source: "/reserve" }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success !== true) {
        throw new Error(response.status === 429 ? "Too many attempts. Wait a minute and try again." : "We couldn’t save your email. Please try again.");
      }
      setState("done");
    } catch (failure) {
      setError(failure instanceof Error && failure.message !== "Failed to fetch" ? failure.message : "We couldn’t connect. Please try again.");
      setState("error");
    }
  }
  const inputStyle = "mt-2 min-h-12 w-full rounded-[4px] border border-[#303A48] bg-[#080A0E] px-3 text-[#F5F6F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83A50]";
  if (state === "done") return <div role="status"><h2 className="text-2xl font-semibold">You’re on the list.</h2><p className="mt-2 text-sm text-[#A5AFBD]">We’ll email you when reservations open. Nothing was charged.</p></div>;
  return <form onSubmit={submit} className="space-y-5" aria-busy={state === "working"}>
    <div><label className="block text-sm font-semibold" htmlFor="reserve-email">Email address</label><input id="reserve-email" name="email" className={inputStyle} type="email" autoComplete="email" maxLength={254} required disabled={state === "working"} /></div>
    <div><label className="block text-sm font-semibold" htmlFor="reserve-finish">Preferred finish <span className="font-normal text-[#A5AFBD]">(optional)</span></label><select id="reserve-finish" name="finish" className={inputStyle} defaultValue="" disabled={state === "working"}><option value="">No preference</option><option value="DAY Silver">DAY · Silver and white</option><option value="NIGHT Black">NIGHT · Black</option></select></div>
    {error && <p role="alert" className="text-sm text-[#EB5268]">{error}</p>}
    <button disabled={state === "working"} type="submit" className="min-h-12 w-full rounded-full bg-[#b4233d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#941d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D83A50] disabled:opacity-70 sm:w-auto">{state === "working" ? "Joining…" : "Join the free waitlist"}</button>
    <p className="text-sm text-[#A5AFBD]">Finish preference is not an order or a commitment.</p>
  </form>;
}
