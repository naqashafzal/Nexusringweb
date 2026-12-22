"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Homepage email capture. Email first (low friction); on success the
 * visitor is bridged to the $1 VIP reservation offer.
 */
export default function EmailCapture() {
  const [state, setState] = useState<"idle" | "working" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!email) return;
    setState("working");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "free", email, tier: "Early access", source: "/" }),
      });
      if (!res.ok) throw new Error("failed");
      trackEvent("generate_lead", { source: "/", tier: "Early access" });
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-[4px] border border-[#D83A50]/65 bg-[#11151C] p-5">
        <p className="font-semibold">You’re on the list. 🎉</p>
        <p className="mt-1 text-sm leading-relaxed text-[#A5AFBD]">
          Want the private link to the $89 Founder Edition — only 10 units — when we go live?
          Reserve it with a fully refundable $1.
        </p>
        <a
          href="/reserve#paid"
          onClick={() => trackEvent("vip_cta_click", { source: "/-bridge" })}
          className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-[#b4233d] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#941d32]"
        >
          Reserve VIP for $1
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="home-email">Email address</label>
        <input
          id="home-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-12 flex-1 rounded-full border border-[#303A48] bg-[#080A0E] px-5 text-[#F5F6F8] placeholder:text-[#A5AFBD]"
        />
        <button
          type="submit"
          disabled={state === "working"}
          className="min-h-12 rounded-full bg-[#b4233d] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#941d32] disabled:opacity-60"
        >
          {state === "working" ? "Joining…" : "Get early access"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="mt-2 text-sm text-[#EB5268]">That didn’t go through — please try again.</p>
      )}
      <p className="mt-3 text-xs text-[#A5AFBD]">Free to join. Launch-day email, no spam, unsubscribe anytime.</p>
    </form>
  );
}
