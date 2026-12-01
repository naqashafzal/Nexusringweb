"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Info,
} from "lucide-react";
import {
  KICKSTARTER_FAQS,
  KICKSTARTER_FINISHES,
  KICKSTARTER_TIERS,
  type KickstarterTier,
} from "@/lib/kickstarter-data";

const WAVE_IDS = ["early-bird", "kickstarter-special", "founder", "maker-edition"];

const waveTiers: KickstarterTier[] = WAVE_IDS.map((id) =>
  KICKSTARTER_TIERS.find((t) => t.id === id)
).filter((t): t is KickstarterTier => Boolean(t));

const makerTier = KICKSTARTER_TIERS.find((t) => t.id === "maker-edition");
const earlyBirdTier = KICKSTARTER_TIERS.find((t) => t.id === "early-bird");
const specialTier = KICKSTARTER_TIERS.find((t) => t.id === "kickstarter-special");
const founderTier = KICKSTARTER_TIERS.find((t) => t.id === "founder");

const SIX_FEATURES = [
  {
    title: "Move the ring. Start focusing.",
    body: "Focus starts with your hands, not willpower. Slide the totem from its centre park into a slot, and your desk glows in that mode's colour — crimson for Deep Work, violet for Creative, cyan for Meeting, amber for Break.",
  },
  {
    title: "Four modes, four mindsets.",
    body: "Not four blocklists — four rooms. Deep Work starts you in 90 seconds and parks stray thoughts. Creative guards you back to making. Meeting joins calls in one click and hides your private stuff. Break breathes with you and brings you back on time.",
  },
  {
    title: "It blocks excuses, not emergencies.",
    body: "Open a banned app and Nexus asks why. A real reason passes. Five excuses in a day and the boundary goes hard — and tools you honestly use get offered a permanent pass.",
  },
  {
    title: "Kill the trap, keep the tutorial.",
    body: "Shorts, home feeds, sidebars and rabbit holes are stripped out; search and the exact video you came for still work. Feeds stay paused even in Break, so rest actually rests you.",
  },
  {
    title: "Your phone can't betray you.",
    body: "PC and Android phone lock together over your local network — no back door. VIP contacts, real emergencies and 2FA codes still break through; everything else waits.",
  },
  {
    title: "Hard to quit. Proud to finish. Private by design.",
    body: "Lift the totem early and Nexus asks you to choose on purpose. Finish, and you get an honest debrief of your session — stored only on your machine, exportable to Obsidian or Markdown. No cloud. No subscription.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "Step 01",
    title: "Reserve free today",
    body: "Leave your email and pick your edition. Reserving costs nothing and charges nothing — it simply holds your place in signup order.",
  },
  {
    step: "Step 02",
    title: "We email the line first, in order",
    body: "On launch day, the Kickstarter link goes to the reservation line before anyone else — in the order places were held. Each person gets a window to claim their wave price before the next price opens to everyone.",
  },
  {
    step: "Step 03",
    title: "Pledge on Kickstarter at your wave price",
    body: "You pay only when you pledge on Kickstarter — and Kickstarter only charges you if the campaign reaches its funding goal. If your wave is gone before your window, you keep the next best price. No surprises.",
  },
];

const EXTRA_FAQS = [
  {
    q: "What if my wave sells out before my window?",
    a: "You keep the next best price. If the $89 Early Bird wave fills before your claim window, your place rolls to the $109 Kickstarter Special wave; if that fills, the Founder Edition is $199. Your reservation order never changes — you are always ahead of the public, and we will tell you honestly which wave your window lands in.",
  },
  {
    q: "When do I actually pay?",
    a: "On Kickstarter, when you pledge — nothing is charged today and there is no deposit. Kickstarter is all-or-nothing: your card is only charged if the campaign reaches its funding goal. Shipping and any applicable taxes are charged separately after the campaign, at real cost, through the pledge manager.",
  },
  {
    q: "Maker Edition or Founder Edition — what is the difference?",
    a: "Same brain, different body. Both editions carry identical electronics, software, and all six focus features, with lifetime core apps and zero subscription. The Founder Edition is CNC aluminium and numbered, sold in waves ($89 for the first 10, $109 for the next 100, then $199). The Maker Edition is an assembled 3D-printed body at $79 flat — unlimited, and available for the whole campaign.",
  },
];

export default function ReservePage() {
  const [edition, setEdition] = useState<"founder" | "maker">("founder");
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const finish = KICKSTARTER_FINISHES[selectedFinish];

  const selectedTierName =
    edition === "maker"
      ? makerTier?.name ?? "Maker Edition — Nexus & App"
      : "Founder Edition — Reservation Wave Line";
  const selectedPrice =
    edition === "maker"
      ? makerTier?.price ?? "$79"
      : `${earlyBirdTier?.price ?? "$89"} / ${specialTier?.price ?? "$109"} / ${
          founderTier?.price ?? "$199"
        } by position in line`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "reservation",
          name: name.trim() || undefined,
          email: email.trim(),
          tier: selectedTierName,
          finish: finish.name,
          price: selectedPrice,
          source: "/reserve",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to hold your place at this moment. Please try again."
        );
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to record your reservation. Please try again.";
      setErrorMessage(msg);
      setSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080A0E] text-[#F5F6F8] font-sans pt-32 pb-32 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#303A48_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* HERO SECTION */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-16 text-center">
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D83A50]/40 bg-[#D83A50]/10 text-[#D83A50] text-[11px] font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D83A50]" />
            Kickstarter Prelaunch · January 1, 2027
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tighter leading-[1.0] text-white">
            RESERVE YOUR
            <br />
            <span className="text-[#D83A50]">PLACE IN LINE.</span>
          </h1>

          <p className="text-[#F5F6F8] font-display font-bold tracking-wide text-lg">
            Less Scroll. More Life.
          </p>

          <p className="text-[#A5AFBD] text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Nexus Ring is a physical off-switch for distractions — slide the magnetic totem into
            Deep Work, Creative, Meeting, or Break, and your computer and Android phone follow.
            The <strong className="text-white">Founder Edition</strong> is CNC aluminium and
            numbered, and it is sold in waves: the{" "}
            <strong className="text-white">first 10 places in line get it at $89</strong>, the{" "}
            <strong className="text-white">next 100 at $109</strong>, then it is{" "}
            <strong className="text-white">$199</strong>. The{" "}
            <strong className="text-white">Maker Edition</strong> — the same brain in a
            3D-printed body — is <strong className="text-white">$79 flat</strong> for everyone,
            no line needed. Reserving is free, and nothing is charged today.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#reserve-form"
              className="px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_25px_rgba(255,64,90,0.35)] inline-flex items-center gap-2"
            >
              <span>Reserve my place — free</span>
              <ChevronRight size={16} />
            </a>
            <span className="text-xs font-mono text-[#778292]">
              Kickstarter prelaunch opens January 1, 2027 · Reservations get the link first, in order
            </span>
          </div>
        </div>
      </section>

      {/* WAVE LADDER */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-28">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
            The Wave Ladder
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white">
            EARLY IN LINE, EARLY IN PRICE.
          </h2>
          <p className="text-[#A5AFBD] text-sm font-light max-w-2xl mx-auto leading-relaxed">
            Founder Edition waves are filled in reservation order — when a wave is gone, it is
            gone, and the next price is the honest price. The Maker Edition never sells out.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {waveTiers.map((t) => (
            <div
              key={t.id}
              className={`p-6 rounded-3xl border space-y-4 flex flex-col ${
                t.featured
                  ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_25px_rgba(255,64,90,0.12)]"
                  : "border-[#303A48] bg-[#11151C]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                    t.featured
                      ? "border-[#D83A50]/40 bg-[#D83A50]/15 text-[#D83A50]"
                      : "border-[#303A48] bg-[#080A0E] text-[#A5AFBD]"
                  }`}
                >
                  {t.badge}
                </span>
                <span className="text-[10px] font-mono text-[#778292] uppercase tracking-wider">
                  {t.id === "maker-edition" ? "Maker" : "Founder"}
                </span>
              </div>
              <div>
                <span className="text-4xl font-mono font-bold text-[#D83A50]">{t.price}</span>
                {t.regularPrice && (
                  <span className="text-xs font-mono text-[#778292] line-through ml-2">
                    {t.regularPrice}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-base text-white leading-snug">
                {t.shortName}
              </h3>
              <p className="text-[10px] font-mono text-[#778292] uppercase tracking-wider">
                {t.limit}
              </p>
              <p className="text-xs text-[#A5AFBD] font-light leading-relaxed">{t.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVATION FORM */}
      <section id="reserve-form" className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-28 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Edition & Finish (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Edition Selection */}
            <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
                    Step 01
                  </span>
                  <h3 className="text-xl font-display font-bold text-white">
                    Choose Your Edition
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#A5AFBD]">Free reservation</span>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setEdition("founder")}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                    edition === "founder"
                      ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_20px_rgba(255,64,90,0.1)]"
                      : "border-[#303A48] bg-[#080A0E] hover:border-[#A5AFBD]/40"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-bold text-base text-white">
                        Founder Edition — Wave Line
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded border border-[#D83A50]/40 bg-[#D83A50]/15 text-[#D83A50]">
                        Aluminium · Numbered
                      </span>
                    </div>
                    <p className="text-xs text-[#A5AFBD] font-light">
                      CNC aluminium, numbered Founder unit. Your place in line decides your
                      wave: first 10 at $89, next 100 at $109, then $199.
                    </p>
                    <p className="text-[10px] font-mono text-[#778292] pt-1">
                      Est. Delivery Jul 2027 · Worldwide shipping charged separately after the campaign
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-lg font-mono font-bold text-[#D83A50] block">$89–$199</span>
                    <span className="text-[10px] font-mono text-[#778292]">by position</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setEdition("maker")}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                    edition === "maker"
                      ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_20px_rgba(255,64,90,0.1)]"
                      : "border-[#303A48] bg-[#080A0E] hover:border-[#A5AFBD]/40"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-bold text-base text-white">
                        {makerTier?.name ?? "Maker Edition — Nexus & App"}
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded border border-[#303A48] bg-[#11151C] text-[#A5AFBD]">
                        {makerTier?.badge ?? "Same Brain · Printed Body"}
                      </span>
                    </div>
                    <p className="text-xs text-[#A5AFBD] font-light">
                      The same brain and all six features in an assembled 3D-printed body.
                      $79 flat, unlimited — no line, no waves, it stays for the whole campaign.
                    </p>
                    <p className="text-[10px] font-mono text-[#778292] pt-1">
                      Est. Delivery Jul 2027 · Worldwide shipping charged separately after the campaign
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-lg font-mono font-bold text-[#D83A50] block">
                      {makerTier?.price ?? "$79"}
                    </span>
                    <span className="text-[10px] font-mono text-[#778292]">flat, always</span>
                  </div>
                </button>
              </div>
            </div>

            {/* 2. Finish Selection */}
            <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
                    Step 02
                  </span>
                  <h3 className="text-xl font-display font-bold text-white">
                    Choose Your Finish
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#A5AFBD]">{finish.name}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {KICKSTARTER_FINISHES.map((f, i) => {
                  const isActive = selectedFinish === i;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFinish(i)}
                      className={`p-4 rounded-2xl border text-left transition-all duration-200 relative overflow-hidden cursor-pointer ${
                        isActive
                          ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_20px_rgba(255,64,90,0.15)]"
                          : "border-[#303A48] bg-[#080A0E] hover:border-[#A5AFBD]/40"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div
                          className="w-4 h-4 rounded-full border border-white/20"
                          style={{ backgroundColor: f.color }}
                        />
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: f.accent }}
                        />
                      </div>
                      <p className="font-display font-bold text-xs text-white leading-snug">
                        {f.name}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#A5AFBD] font-light leading-relaxed border-l-2 border-[#D83A50] pl-3">
                {finish.desc}
              </p>
              {edition === "maker" && (
                <p className="text-xs text-[#778292] font-light leading-relaxed">
                  Finishes are a Founder Edition choice — the Maker Edition is a 3D-printed
                  body. Your finish pick is kept on file in case you move up to aluminium.
                </p>
              )}
            </div>
          </div>

          {/* RIGHT: Reservation Form (5 cols) */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#303A48] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#A5AFBD] uppercase tracking-widest block">
                    Your Reservation · {finish.name}
                  </span>
                  <p className="font-display font-bold text-lg text-white">{selectedTierName}</p>
                </div>
                <span className="text-right text-sm font-mono font-bold text-[#D83A50]">
                  {edition === "maker" ? selectedPrice : "Wave price"}
                  {edition === "founder" && (
                    <span className="block text-[10px] font-normal text-[#778292]">
                      {selectedPrice}
                    </span>
                  )}
                </span>
              </div>

              <div className="border-t border-[#303A48] pt-1">
                {submitted ? (
                  <div className="space-y-4 p-5 rounded-2xl border border-[#35C98A]/30 bg-[#35C98A]/10 text-center">
                    <CheckCircle2 size={32} className="text-[#35C98A] mx-auto" />
                    <h4 className="text-lg font-display font-bold text-white">
                      Your place is held.
                    </h4>
                    <p className="text-xs text-[#A5AFBD] font-light leading-relaxed">
                      We recorded{" "}
                      <span className="font-mono text-white font-semibold">{email}</span> in
                      signup order for the{" "}
                      <span className="text-white font-semibold">{selectedTierName}</span> (
                      {finish.name}). On launch day we email the line first, in order — you
                      will get your own window to claim your wave price before it opens to
                      everyone. Nothing has been charged.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmail("");
                        setName("");
                      }}
                      className="mt-2 px-5 py-2.5 rounded-xl border border-[#303A48] bg-[#1B222D] text-xs font-mono text-white hover:border-[#A5AFBD] transition-colors cursor-pointer"
                    >
                      Reserve another email
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMessage && (
                      <div className="p-3 rounded-xl border border-red-500/40 bg-red-500/10 text-red-200 text-xs flex items-start gap-2">
                        <AlertCircle size={15} className="shrink-0 text-red-400 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="space-y-2">
                      <label
                        htmlFor="reserve-name"
                        className="text-[11px] font-mono text-[#A5AFBD] uppercase tracking-wider block"
                      >
                        Name <span className="text-[#778292]">(optional)</span>
                      </label>
                      <input
                        id="reserve-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-[#080A0E] border border-[#303A48] rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#D83A50] text-sm font-mono transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="reserve-email"
                        className="text-[11px] font-mono text-[#A5AFBD] uppercase tracking-wider block"
                      >
                        Email — your place in line is tied to it
                      </label>
                      <input
                        id="reserve-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMessage) setErrorMessage("");
                        }}
                        placeholder="you@domain.com"
                        required
                        className="w-full bg-[#080A0E] border border-[#303A48] rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#D83A50] text-sm font-mono transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-bold text-sm tracking-wide text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_25px_rgba(255,64,90,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span>Holding your place...</span>
                      ) : (
                        <>
                          <span>Reserve my place — free</span>
                          <ChevronRight size={16} />
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-[#778292] font-light leading-relaxed text-center">
                      No payment, no deposit, nothing charged today. You pay only if you
                      pledge on Kickstarter — and Kickstarter charges only if the campaign
                      funds.
                    </p>
                  </form>
                )}
              </div>

              <div className="space-y-2 pt-3 border-t border-[#303A48] text-xs font-mono text-[#A5AFBD]">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[#35C98A]" />
                  <span>Free reservation · No deposit · Cancel anytime by unsubscribing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Info size={14} className="text-[#D83A50]" />
                  <span>Est. hardware delivery Jul 2027 · Shipping charged separately after the campaign</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW THE LINE WORKS */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-28">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
            How The Line Works
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white">
            THREE STEPS. NO GAMES.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HOW_IT_WORKS.map((s) => (
            <div
              key={s.step}
              className="p-6 rounded-3xl border border-[#303A48] bg-[#11151C] space-y-3"
            >
              <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
                {s.step}
              </span>
              <h3 className="text-lg font-display font-bold text-white leading-snug">{s.title}</h3>
              <p className="text-xs text-[#A5AFBD] font-light leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BRAIN LAYER STRIP */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-28">
        <div className="rounded-3xl border border-[#D83A50]/40 bg-[#D83A50]/10 px-8 py-10 text-center space-y-3">
          <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
            The Brain Layer
          </span>
          <p className="text-2xl md:text-3xl font-display font-black tracking-tight text-white leading-snug">
            They used brain science to trap you. We used brain science to set you free.
          </p>
        </div>
      </section>

      {/* SIX FEATURES */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-28">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
            What It Does
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white">
            THE SIX FEATURES, IN PLAIN WORDS.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SIX_FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="h-full p-6 rounded-2xl border border-[#303A48] bg-[#11151C] space-y-3"
            >
              <span className="text-[10px] font-mono text-[#D83A50] tracking-widest">
                FEATURE 0{i + 1}
              </span>
              <h3 className="text-base font-display font-bold text-white leading-snug">
                {f.title}
              </h3>
              <p className="text-xs text-[#A5AFBD] leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WORKS WITH */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-28">
        <div className="rounded-3xl border border-[#303A48] bg-[#11151C] px-8 py-8 text-center space-y-3">
          <span className="text-[10px] font-mono text-[#A5AFBD] uppercase tracking-widest block">
            Works With
          </span>
          <p className="text-lg font-display font-bold text-white tracking-wide">
            Windows · macOS · Linux · Android
          </p>
          <p className="text-xs text-[#778292] font-light">
            iPhone is not in the launch version — phone sync at launch is Android only, while
            desktop modes work fully on Mac, Windows, and Linux.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative max-w-[900px] mx-auto px-6 md:px-12">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
            Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white">
            BEFORE YOU ASK.
          </h2>
        </div>

        <div className="space-y-4">
          {[...EXTRA_FAQS, ...KICKSTARTER_FAQS].map((faq) => (
            <div
              key={faq.q}
              className="p-6 rounded-2xl border border-[#303A48] bg-[#11151C] space-y-2"
            >
              <h3 className="text-base font-display font-bold text-white">{faq.q}</h3>
              <p className="text-sm text-[#A5AFBD] font-light leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-xs font-mono text-[#778292] mt-14">
          Less Scroll. More Life. — Nexus Ring · Kickstarter Prelaunch January 1, 2027
        </p>
      </section>
    </main>
  );
}
