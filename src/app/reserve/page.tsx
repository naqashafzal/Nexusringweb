"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Info,
  Play,
  Check,
  Copy,
  X,
} from "lucide-react";
import {
  KICKSTARTER_FAQS,
  KICKSTARTER_FINISHES,
  KICKSTARTER_MODES,
  KICKSTARTER_TIERS,
  type KickstarterTier,
} from "@/lib/kickstarter-data";
import { trackEvent, VIP_PAYMENT_LINK } from "@/lib/analytics";

const WAVE_IDS = ["early-bird", "kickstarter-special", "founder", "maker-edition"];

const waveTiers: KickstarterTier[] = WAVE_IDS.map((id) =>
  KICKSTARTER_TIERS.find((t) => t.id === id)
).filter((t): t is KickstarterTier => Boolean(t));

const makerTier = KICKSTARTER_TIERS.find((t) => t.id === "maker-edition");
const earlyBirdTier = KICKSTARTER_TIERS.find((t) => t.id === "early-bird");
const specialTier = KICKSTARTER_TIERS.find((t) => t.id === "kickstarter-special");
const founderTier = KICKSTARTER_TIERS.find((t) => t.id === "founder");

const PAIN_STATEMENTS = [
  {
    big: "You open YouTube for one tutorial.",
    punch: "You lose the hour.",
  },
  {
    big: "Your willpower is one person.",
    punch: "Their algorithm is a trillion-dollar industry.",
  },
  {
    big: "Every app on your phone",
    punch: "is designed to keep you scrolling.",
  },
];

const SHARED_FEELING = [
  "I sit down to work — and somehow I'm forty minutes deep in videos I never chose to watch.",
  "I tell myself 'five more minutes' at midnight. It is never five minutes.",
  "Every blocker app I've ever installed, I've deleted or worked around in one weak moment.",
];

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
    step: "01",
    title: "Claim your place — VIP or free",
    body: "Go VIP with a $1 refundable deposit for a priority place ahead of the free list, or reserve free with just your email. Either way, pick your edition and your place is held in signup order.",
  },
  {
    step: "02",
    title: "We email the line first, in order",
    body: "On launch day, the Kickstarter link goes to the reservation line before anyone else — VIPs get their early-warning email 24 hours before the public link, then the line is served in the order places were held. Each person gets a window to claim their wave price before the next price opens to everyone.",
  },
  {
    step: "03",
    title: "Pledge on Kickstarter at your wave price",
    body: "You pay only when you pledge on Kickstarter — and Kickstarter only charges you if the campaign reaches its funding goal. If your wave is gone before your window, you keep the next best price. No surprises.",
  },
];

const EXTRA_FAQS = [
  {
    q: "How does the $1 VIP reservation work?",
    a: "You pay a one-time $1 deposit, securely through Stripe. It holds a priority place in the wave line — VIPs are served first, ahead of the free list, in signup order. The $1 is a deposit, not the product price: it is refunded in full when you pledge on Kickstarter on launch day, and you can ask for it back any time before launch, no questions asked. VIPs also get the launch link 24 hours before the public link.",
  },
  {
    q: "Is the free reservation still real?",
    a: "Yes — completely. Free reservations are honoured in signup order, right after the VIP line. You get the launch email and your own window to claim your wave price, and reserving free costs nothing and charges nothing. VIP simply puts you ahead of the free list.",
  },
  {
    q: "What if my wave sells out before my window?",
    a: "You keep the next best price. If the $89 Early Bird wave fills before your claim window, your place rolls to the $109 Kickstarter Special wave; if that fills, the Founder Edition is $199. Your reservation order never changes — you are always ahead of the public, and we will tell you honestly which wave your window lands in.",
  },
  {
    q: "When do I actually pay?",
    a: "On Kickstarter, when you pledge. The only money that can move before that is the optional VIP reservation — a one-time $1 deposit through Stripe, refunded in full when you pledge on launch day, or any time you ask before launch. Kickstarter itself is all-or-nothing: your pledge is only charged if the campaign reaches its funding goal. Shipping and any applicable taxes are charged separately after the campaign, at real cost, through the pledge manager.",
  },
  {
    q: "Maker Edition or Founder Edition — what is the difference?",
    a: "Same brain, different body. Both editions carry identical electronics, software, and all six focus features, with lifetime core apps and zero subscription. The Founder Edition is CNC aluminium and numbered, sold in waves ($89 for the first 10, $109 for the next 100, then $199). The Maker Edition is an assembled 3D-printed body at $79 flat — unlimited, and available for the whole campaign.",
  },
];

// Kickstarter Prelaunch opens Jan 1, 2027 at 00:00 Asia/Karachi (UTC+5).
const PRELAUNCH_TARGET_MS = Date.UTC(2026, 11, 31, 19, 0, 0);

function useCountdown() {
  const [parts, setParts] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, PRELAUNCH_TARGET_MS - Date.now());
      setParts({
        d: Math.floor(diff / 86_400_000),
        h: Math.floor((diff / 3_600_000) % 24),
        m: Math.floor((diff / 60_000) % 60),
        s: Math.floor((diff / 1_000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return parts;
}

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function ReservePage() {
  const countdown = useCountdown();
  const [copied, setCopied] = useState(false);
  const [edition, setEdition] = useState<"founder" | "maker">("founder");
  const [path, setPath] = useState<"vip" | "free">("vip");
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
          type: path,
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
      trackEvent("generate_lead", { edition, path });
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

  const handleCopyLink = async () => {
    const url = "https://nexusring.tech/reserve";
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        setCopied(false);
      }
      document.body.removeChild(ta);
    }
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <main className="min-h-screen bg-[#080A0E] text-[#F5F6F8] font-sans overflow-x-hidden">
      {/* ════════════════ ANNOUNCEMENT BAR ════════════════ */}
      <div className="relative bg-[#D83A50] text-white mt-16 md:mt-20">
        <p className="max-w-[1300px] mx-auto px-4 py-3 text-center text-[11px] sm:text-xs md:text-sm font-mono font-bold tracking-widest uppercase">
          Kickstarter Prelaunch — Jan 1, 2027 · Founder waves are limited: first 10 @ $89
        </p>
      </div>

      {/* ════════════════ 1. HERO ════════════════ */}
      <section className="relative pt-14 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-[1300px] mx-auto px-6 md:px-12 text-center space-y-8 md:space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D83A50]/40 bg-[#D83A50]/10 text-[#D83A50] text-[11px] font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D83A50]" />
            Kickstarter Prelaunch · January 1, 2027
          </div>

          <h1 className="font-display font-black tracking-tighter leading-[0.95] text-white uppercase text-6xl sm:text-7xl lg:text-8xl xl:text-9xl">
            Your phone is
            <br />
            stealing your life.
            <br />
            <span className="text-[#D83A50]">Take it back.</span>
          </h1>

          <p className="text-[#A5AFBD] text-lg md:text-2xl font-light leading-relaxed max-w-3xl mx-auto">
            Nexus Ring is a <strong className="text-white font-semibold">physical off-switch for distractions</strong>.
            Dock the totem, and your PC and Android phone switch into focus — feeds stripped,
            work tools open, excuses blocked. No willpower required. No subscription. Ever.
          </p>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#choose-path"
                onClick={() => trackEvent("vip_cta_click", { location: "hero" })}
                className="inline-flex items-center gap-3 px-10 py-5 md:px-14 md:py-6 rounded-2xl font-display font-black uppercase tracking-wide text-lg md:text-2xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_45px_rgba(255,64,90,0.4)]"
              >
                <span>Become a VIP — $1</span>
                <ChevronRight size={26} />
              </a>
              <a
                href="#reserve-form"
                onClick={() => {
                  setPath("free");
                  trackEvent("reserve_cta_click", { location: "hero" });
                }}
                className="inline-flex items-center gap-2 px-8 py-4 md:py-5 rounded-2xl font-display font-bold uppercase tracking-wide text-sm md:text-base text-white border border-[#303A48] bg-[#11151C] hover:border-[#A5AFBD]/50 transition-all duration-200"
              >
                <span>Reserve free</span>
              </a>
            </div>
            <p className="text-xs md:text-sm font-mono text-[#778292] tracking-wide">
              VIP $1 deposit — fully refundable any time · Free reservation always open · Kickstarter Prelaunch Jan 1, 2027
            </p>
            <p className="text-[11px] md:text-xs font-mono text-[#A5AFBD] tracking-[0.2em] uppercase pt-2">
              100% Local Privacy · Zero Subscriptions · Lifetime Core Apps · Windows · Mac · Linux · Android
            </p>
          </div>

          {/* Countdown to prelaunch */}
          <div className="max-w-2xl mx-auto rounded-3xl border border-[#303A48] bg-[#11151C] px-6 py-7 md:py-8 space-y-4">
            <span className="text-[10px] md:text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              Prelaunch opens in
            </span>
            <div className="flex items-start justify-center gap-3 sm:gap-6 font-mono">
              {[
                { v: pad2(countdown.d), l: "Days" },
                { v: pad2(countdown.h), l: "Hours" },
                { v: pad2(countdown.m), l: "Mins" },
                { v: pad2(countdown.s), l: "Secs" },
              ].map((u, i) => (
                <React.Fragment key={u.l}>
                  {i > 0 && (
                    <span className="text-4xl sm:text-6xl font-black text-[#303A48] leading-none pt-1">
                      :
                    </span>
                  )}
                  <div className="text-center">
                    <span className="block text-4xl sm:text-6xl font-black text-white leading-none tabular-nums">
                      {u.v}
                    </span>
                    <span className="block text-[10px] text-[#778292] uppercase tracking-widest mt-2">
                      {u.l}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <p className="text-[11px] font-mono text-[#778292]">
              January 1, 2027 · 00:00 PKT — the line gets the link first, in order.
            </p>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 md:px-8 mt-14 md:mt-20">
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden border border-[#303A48] shadow-2xl">
            <Image
              src="/images/kickstarter/ks-desk-prototype-hero.jpg"
              alt="Nexus Ring dock and magnetic totem on a desk — the physical off-switch for distractions"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ════════════════ CHOOSE YOUR PLACE — VIP FIRST ════════════════ */}
      <section
        id="choose-path"
        className="relative py-20 md:py-28 border-t border-[#303A48] scroll-mt-24"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              Choose your place
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Two ways in.<br />
              <span className="text-[#D83A50]">VIP goes first.</span>
            </h2>
            <p className="text-[#A5AFBD] text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
              The wave line is served in order — and VIPs stand ahead of the free list.
              One dollar, fully refundable, puts you in front.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_1fr] gap-5 items-stretch pt-4">
            {/* VIP card — dominant */}
            <div className="relative p-8 md:p-10 rounded-3xl border-2 border-[#D83A50] bg-[#1B222D] shadow-[0_0_45px_rgba(255,64,90,0.2)] space-y-7">
              <span className="absolute -top-3.5 left-8 text-[10px] font-mono font-bold px-3 py-1.5 rounded-full bg-[#D83A50] text-white uppercase tracking-widest">
                Recommended
              </span>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase pt-1">
                  VIP Reservation
                </h3>
                <div className="text-right">
                  <span className="text-7xl md:text-8xl font-display font-black text-[#D83A50] tracking-tight leading-none">
                    $1
                  </span>
                  <span className="block text-[10px] font-mono text-[#A5AFBD] uppercase tracking-wider mt-2">
                    One-time · Fully refundable
                  </span>
                </div>
              </div>

              <p className="text-base md:text-lg text-[#F5F6F8] font-light leading-relaxed">
                A one-dollar deposit that moves you to the front of the line — refunded in
                full when you pledge on launch day, or any time you ask.
              </p>

              <ul className="space-y-3.5 text-sm md:text-base text-[#F5F6F8] font-light leading-relaxed">
                {[
                  "Priority place in the wave line — ahead of the entire free list",
                  "Refunded in full when you pledge on launch day — or any time you ask, no questions",
                  "VIP early-warning email 24 hours before the public link",
                  "The free 7-Day Dopamine Reset guide",
                  "Founding VIP status — marked in the line from day one",
                ].map((benefit) => (
                  <li key={benefit} className="flex gap-2.5">
                    <Check size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {VIP_PAYMENT_LINK ? (
                <div className="space-y-3">
                  <a
                    href={VIP_PAYMENT_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("vip_cta_click", { location: "choose" })}
                    className="w-full inline-flex items-center justify-center gap-3 px-10 py-5 md:py-6 rounded-2xl font-display font-black uppercase tracking-wide text-lg md:text-xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.4)]"
                  >
                    <span>Claim VIP — $1</span>
                    <ChevronRight size={24} />
                  </a>
                  <p className="text-xs md:text-sm font-mono text-[#A5AFBD] text-center leading-relaxed">
                    Paid securely via Stripe. The email you use at checkout is your place
                    in the VIP line.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <a
                    href="#reserve-form"
                    onClick={() => {
                      setPath("vip");
                      trackEvent("vip_cta_click", { location: "choose" });
                    }}
                    className="w-full inline-flex items-center justify-center gap-3 px-10 py-5 md:py-6 rounded-2xl font-display font-black uppercase tracking-wide text-lg md:text-xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.4)]"
                  >
                    <span>Get VIP first access</span>
                    <ChevronRight size={24} />
                  </a>
                  <p className="text-xs md:text-sm font-mono text-[#A5AFBD] text-center leading-relaxed">
                    VIP checkout opens shortly — VIP signups are emailed the payment link
                    first.
                  </p>
                </div>
              )}
            </div>

            {/* Free card — muted */}
            <div className="p-8 md:p-10 rounded-3xl border border-[#303A48] bg-[#11151C] space-y-7 flex flex-col">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase pt-1">
                  Free Reservation
                </h3>
                <div className="text-right">
                  <span className="text-7xl md:text-8xl font-display font-black text-[#A5AFBD] tracking-tight leading-none">
                    $0
                  </span>
                  <span className="block text-[10px] font-mono text-[#778292] uppercase tracking-wider mt-2">
                    No deposit · No charge
                  </span>
                </div>
              </div>

              <p className="text-base md:text-lg text-[#A5AFBD] font-light leading-relaxed">
                The original reservation. Your place is real and honoured — it simply
                stands behind the VIP line.
              </p>

              <ul className="space-y-3.5 text-sm md:text-base text-[#A5AFBD] font-light leading-relaxed">
                {[
                  "A place in the wave line, after VIPs, in signup order",
                  "Launch-day email when your window opens",
                  "The free 7-Day Dopamine Reset guide",
                ].map((benefit) => (
                  <li key={benefit} className="flex gap-2.5">
                    <Check size={17} className="text-[#778292] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-3">
                <a
                  href="#reserve-form"
                  onClick={() => {
                    setPath("free");
                    trackEvent("reserve_cta_click", { location: "choose" });
                  }}
                  className="w-full inline-flex items-center justify-center gap-3 px-10 py-5 md:py-6 rounded-2xl font-display font-black uppercase tracking-wide text-lg md:text-xl text-white border border-[#303A48] bg-[#080A0E] hover:border-[#A5AFBD]/50 transition-all duration-200"
                >
                  <span>Reserve free</span>
                  <ChevronRight size={24} />
                </a>
                <p className="text-xs md:text-sm font-mono text-[#778292] text-center leading-relaxed">
                  Nothing charged, ever, until you choose to pledge on Kickstarter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ 2. VIDEO ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-10">
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono text-[#D83A50] uppercase tracking-widest">
              <Play size={14} /> See it, don&apos;t read about it
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Watch it work —<br />
              <span className="text-[#D83A50]">30 seconds.</span>
            </h2>
          </div>

          {/* Video placeholder — the 30-second film will be dropped in here. */}
          <div className="relative rounded-3xl overflow-hidden border border-[#303A48] bg-black shadow-2xl">
            <div className="relative w-full aspect-video">
              <Image
                src="/images/kickstarter/ks-hero-poster.png"
                alt="Nexus Ring — the 30-second film is coming soon"
                fill
                className="object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 space-y-5">
                <span className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#D83A50] flex items-center justify-center shadow-[0_0_45px_rgba(255,64,90,0.5)]">
                  <Play size={38} className="text-white translate-x-0.5" fill="currentColor" />
                </span>
                <p className="font-display font-black uppercase tracking-tight text-white text-2xl sm:text-4xl lg:text-5xl leading-tight">
                  The 30-second film
                  <br />
                  drops here
                </p>
                <p className="text-sm md:text-base font-mono text-[#A5AFBD]">
                  Video coming soon — the Nexus Ring story in half a minute.
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-sm md:text-base font-mono text-[#778292]">
            One dock. One totem. Your whole desk changes state.
          </p>
        </div>
      </section>

      {/* ════════════════ 3. THE PROBLEM ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48] bg-[#11151C]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-16 md:space-y-24">
          <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block text-center">
            The problem
          </span>

          {PAIN_STATEMENTS.map((s, i) => (
            <div key={s.big} className="text-center space-y-3">
              <span className="text-sm font-mono text-[#778292] tracking-widest">
                0{i + 1}
              </span>
              <p className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.05]">
                {s.big}
              </p>
              <p className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-[#D83A50] leading-[1.05]">
                {s.punch}
              </p>
            </div>
          ))}

          <p className="text-center text-[#A5AFBD] text-base md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            That is not a discipline problem. That is a design problem — and it was designed
            on purpose, by the best-funded engineers on Earth.
          </p>
        </div>
      </section>

      {/* ════════════════ WHY NOT JUST USE AN APP? ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              The honest comparison
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Why not just<br />
              <span className="text-[#D83A50]">use an app?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-8 rounded-3xl border border-[#303A48] bg-[#11151C] space-y-5">
              <h3 className="text-2xl font-display font-black text-white uppercase">App blockers</h3>
              <ul className="space-y-3 text-sm md:text-base text-[#A5AFBD] font-light leading-relaxed">
                <li className="flex gap-2.5">
                  <X size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>They live inside the exact screen causing the problem.</span>
                </li>
                <li className="flex gap-2.5">
                  <X size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>Two clicks to disable — and a weak moment is all it takes.</span>
                </li>
                <li className="flex gap-2.5">
                  <X size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>Most charge $40–$100 a year, forever, to guard your own attention.</span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl border border-[#303A48] bg-[#11151C] space-y-5">
              <h3 className="text-2xl font-display font-black text-white uppercase">Willpower</h3>
              <ul className="space-y-3 text-sm md:text-base text-[#A5AFBD] font-light leading-relaxed">
                <li className="flex gap-2.5">
                  <X size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>It&apos;s you, one tired brain, against a trillion-dollar industry.</span>
                </li>
                <li className="flex gap-2.5">
                  <X size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>It runs out exactly when you need it most — late, tired, stressed.</span>
                </li>
                <li className="flex gap-2.5">
                  <X size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>Every day starts the fight again from zero.</span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl border border-[#D83A50] bg-[#1B222D] shadow-[0_0_35px_rgba(255,64,90,0.12)] space-y-5">
              <h3 className="text-2xl font-display font-black text-[#D83A50] uppercase">Nexus Ring</h3>
              <ul className="space-y-3 text-sm md:text-base text-[#F5F6F8] font-light leading-relaxed">
                <li className="flex gap-2.5">
                  <Check size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>Physical. The decision lives on your desk, not inside the trap.</span>
                </li>
                <li className="flex gap-2.5">
                  <Check size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>One dock runs your whole workspace — PC and Android phone together.</span>
                </li>
                <li className="flex gap-2.5">
                  <Check size={17} className="text-[#D83A50] shrink-0 mt-0.5" />
                  <span>Zero subscription. Lifetime core apps. 100% local and private.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center pt-2">
            <a
              href="#reserve-form"
              onClick={() => trackEvent("reserve_cta_click", { location: "mid" })}
              className="inline-flex items-center gap-3 px-10 py-5 md:px-12 md:py-5 rounded-2xl font-display font-black uppercase tracking-wide text-base md:text-xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.35)]"
            >
              <span>Reserve my place — free</span>
              <ChevronRight size={22} />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════ 4. WHAT PEOPLE SAY ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              What people say
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              People know<br />
              <span className="text-[#D83A50]">this feeling.</span>
            </h2>
            <p className="text-[#778292] text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed">
              Nexus hasn&apos;t shipped yet, so there are no reviews to cherry-pick. These are
              the sentences almost everyone says when we describe the problem Nexus is built
              to kill — in their own words, about their own days.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SHARED_FEELING.map((quote) => (
              <figure
                key={quote}
                className="p-8 rounded-3xl border border-[#303A48] bg-[#11151C] flex flex-col justify-between gap-6"
              >
                <span className="text-5xl font-display font-black text-[#D83A50] leading-none">
                  &ldquo;
                </span>
                <blockquote className="text-lg md:text-xl font-display font-bold text-white leading-snug">
                  {quote}
                </blockquote>
                <figcaption className="text-[10px] font-mono text-[#778292] uppercase tracking-widest">
                  Said by almost everyone, about almost every day
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="rounded-3xl border border-[#D83A50]/50 bg-[#D83A50]/10 px-8 py-12 md:py-16 text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              The mission
            </span>
            <p className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Less Scroll. <span className="text-[#D83A50]">More Life.</span>
            </p>
            <p className="text-[#A5AFBD] text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
              That&apos;s why Nexus Ring exists: a physical off-switch for the apps engineered
              to keep you scrolling — built by people who were losing the same fight, and
              decided to move it off the screen and onto the desk.
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════ 5. THE PRODUCT ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48] bg-[#11151C]">
        <div className="max-w-[1300px] mx-auto px-6 md:px-12 space-y-14">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              The product
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              One ring.<br />
              <span className="text-[#D83A50]">Four states of mind.</span>
            </h2>
          </div>

          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden border border-[#303A48] shadow-2xl">
            <Image
              src="/images/prototype-top-down-dock.jpg"
              alt="Nexus Ring dock from above — four mode wells around the central nexus, totem parked in the middle"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-4">
            {KICKSTARTER_MODES.map((mode) => (
              <div
                key={mode.name}
                className="rounded-3xl border border-[#303A48] bg-[#080A0E] px-7 py-7 md:px-10 md:py-9 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
                style={{ borderLeft: `6px solid ${mode.color}` }}
              >
                <h3
                  className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight uppercase shrink-0 md:w-[340px]"
                  style={{ color: mode.color }}
                >
                  {mode.name}
                </h3>
                <p className="text-base md:text-xl text-[#F5F6F8] font-light leading-relaxed">
                  {mode.summary}
                </p>
              </div>
            ))}
          </div>

          <p className="text-center text-sm md:text-base font-mono text-[#778292]">
            Works with Windows · macOS · Linux · Android — iPhone is not in the launch
            version; phone sync at launch is Android only.
          </p>

          <div className="pt-6 space-y-10">
            <h3 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase text-center leading-[1.0]">
              Six features. <span className="text-[#D83A50]">Plain words.</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SIX_FEATURES.map((f, i) => (
                <div
                  key={f.title}
                  className="h-full p-8 rounded-3xl border border-[#303A48] bg-[#080A0E] space-y-4"
                >
                  <span className="text-[11px] font-mono text-[#D83A50] tracking-widest">
                    FEATURE 0{i + 1}
                  </span>
                  <h4 className="text-xl md:text-2xl font-display font-black text-white leading-tight">
                    {f.title}
                  </h4>
                  <p className="text-sm md:text-base text-[#A5AFBD] leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ VALUE STACK ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48]">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              The value stack
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Everything<br />
              <span className="text-[#D83A50]">you get.</span>
            </h2>
          </div>

          <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-7 sm:p-10 space-y-1">
            {([
              {
                item: "The dock + magnetic totem",
                detail:
                  "CNC aluminium, numbered — Founder Edition. Maker Edition: the same electronics in an assembled 3D-printed body.",
              },
              {
                item: "Lifetime core apps",
                detail: "Desktop (Windows, macOS, Linux) + Android companion. Zero subscription, ever.",
              },
              {
                item: "All six focus features",
                detail:
                  "Totem ritual + light language, four brain-state modes, AI Intent Challenge, feed-stripping, PC + Android sync with VIP Dispatch, commitment friction + Focus Session Debrief.",
              },
              {
                item: "Nexus Flow sprints + Nexus Shield",
                detail: "Timed focus sprints from 15 to 90 minutes, with the shield holding your mode while you work.",
              },
              {
                item: "Focus Session Debrief",
                detail:
                  "Focus Quality Score, mode split, blocked attacks and completed targets after every session — 100% local, exportable to Obsidian or Markdown.",
              },
              {
                item: "Production-log updates + Discord community",
                detail: "Follow the build from prototype to production, with the rest of the line.",
              },
              {
                item: "A numbered Founder unit",
                detail: "Founder Edition units are numbered. Your number is yours.",
              },
              {
                item: "VIP early warning — the launch link 24 hours early",
                detail:
                  "VIP reservations only: your claim window opens a full day before the public link — and ahead of the free list.",
                vip: true,
              },
            ] as { item: string; detail: string; vip?: boolean }[]).map((row) => (
              <div
                key={row.item}
                className="flex items-start gap-4 py-4 border-b border-[#303A48]/70 last:border-b-0"
              >
                <span className="mt-1 w-7 h-7 rounded-full bg-[#D83A50]/15 border border-[#D83A50]/40 flex items-center justify-center shrink-0">
                  <Check size={15} className="text-[#D83A50]" />
                </span>
                <div>
                  <p className="text-lg md:text-xl font-display font-bold text-white leading-snug flex flex-wrap items-center gap-2.5">
                    {row.item}
                    {row.vip && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#D83A50]/40 bg-[#D83A50]/15 text-[#D83A50] uppercase tracking-wider">
                        VIP only
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-[#A5AFBD] font-light leading-relaxed">{row.detail}</p>
                </div>
              </div>
            ))}

            <div className="pt-7 space-y-2 text-center">
              <p className="text-sm md:text-base font-mono text-[#778292] uppercase tracking-widest">
                Standing Founder price after the waves: <span className="line-through">$199</span>
              </p>
              <p className="text-2xl md:text-4xl font-display font-black text-white leading-tight">
                In line early: <span className="text-[#D83A50]">$89</span> for the first 10,{" "}
                <span className="text-[#D83A50]">$109</span> for the next 100.
              </p>
              <p className="text-base md:text-lg text-[#A5AFBD] font-light">
                Or the Maker Edition — same brain, printed body — <strong className="text-white">$79 flat</strong>, all campaign.
              </p>
            </div>
          </div>

          <div className="text-center">
            <a
              href="#reserve-form"
              onClick={() => trackEvent("reserve_cta_click", { location: "mid" })}
              className="inline-flex items-center gap-3 px-10 py-5 md:px-12 md:py-5 rounded-2xl font-display font-black uppercase tracking-wide text-base md:text-xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.35)]"
            >
              <span>Reserve my place — free</span>
              <ChevronRight size={22} />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════ 6. BRAIN LAYER ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#D83A50]/40 bg-[#D83A50]/10">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12 text-center space-y-6">
          <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
            The Brain Layer
          </span>
          <p className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white leading-[1.0]">
            They used brain science to trap you.{" "}
            <span className="text-[#D83A50]">We used brain science to set you free.</span>
          </p>
          <p className="text-[#A5AFBD] text-base md:text-xl font-light max-w-3xl mx-auto leading-relaxed">
            The feeds were engineered against your brain — dopamine, novelty, the next hit
            always one swipe away. We sat with neurologists and brain scientists,
            reverse-engineered the trap step by step, and built Nexus backwards from the
            answers: no feed, no next swipe, no fight your willpower has to win alone.
          </p>
        </div>
      </section>

      {/* ════════════════ 7. THE LINE / PRICING ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48]">
        <div className="max-w-[1300px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              The line
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Early in line.<br />
              <span className="text-[#D83A50]">Early in price.</span>
            </h2>
            <p className="text-[#A5AFBD] text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
              The Founder Edition is CNC aluminium and numbered, sold in waves filled in
              reservation order. When a wave is gone, it is gone. The Maker Edition — same
              brain, printed body — never sells out.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {waveTiers.map((t) => (
              <div
                key={t.id}
                className={`p-8 rounded-3xl border space-y-5 flex flex-col ${
                  t.featured
                    ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_35px_rgba(255,64,90,0.15)]"
                    : "border-[#303A48] bg-[#11151C]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-mono px-2.5 py-1 rounded border uppercase tracking-wider ${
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
                  <span className="text-6xl lg:text-7xl font-display font-black text-[#D83A50] tracking-tight">
                    {t.price}
                  </span>
                  {t.regularPrice && (
                    <span className="text-sm font-mono text-[#778292] line-through ml-3">
                      {t.regularPrice}
                    </span>
                  )}
                </div>
                <h3 className="font-display font-black text-xl text-white leading-snug uppercase">
                  {t.shortName}
                </h3>
                <p className="text-[11px] font-mono text-[#778292] uppercase tracking-wider">
                  {t.limit}
                </p>
                <p className="text-sm text-[#A5AFBD] font-light leading-relaxed">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ EARLY LINE BONUSES + CTA ════════════════ */}
      <section className="relative pb-20 md:pb-28">
        <div className="max-w-[1300px] mx-auto px-6 md:px-12 space-y-10">
          <div className="rounded-3xl border border-[#303A48] bg-[#11151C] px-7 py-8 md:px-10 space-y-5">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block text-center">
              Early line bonuses
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 text-center">
              {([
                {
                  title: "Numbered Founder unit",
                  body: "Founder Edition units are numbered — early places, early numbers.",
                },
                {
                  title: "Wave price locked by your place",
                  body: "Your signup order is your price. Nobody who reserves after you can take your wave.",
                },
                {
                  title: "First access to production logs",
                  body: "The line sees the build first — prototypes, CNC runs, and shipping prep, before anyone else.",
                },
                {
                  title: "24-hour early warning",
                  body: "VIPs get the launch link a full day before the public — and ahead of the free list.",
                  vip: true,
                },
              ] as { title: string; body: string; vip?: boolean }[]).map((b) => (
                <div key={b.title} className="space-y-2 px-2">
                  <p className="text-lg font-display font-bold text-white leading-snug">{b.title}</p>
                  {b.vip && (
                    <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded border border-[#D83A50]/40 bg-[#D83A50]/15 text-[#D83A50] uppercase tracking-wider">
                      VIP only
                    </span>
                  )}
                  <p className="text-sm text-[#A5AFBD] font-light leading-relaxed">{b.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <a
              href="#reserve-form"
              onClick={() => trackEvent("reserve_cta_click", { location: "mid" })}
              className="inline-flex items-center gap-3 px-10 py-5 md:px-12 md:py-5 rounded-2xl font-display font-black uppercase tracking-wide text-base md:text-xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.35)]"
            >
              <span>Reserve my place — free</span>
              <ChevronRight size={22} />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════ 8. RESERVATION FORM ════════════════ */}
      <section
        id="reserve-form"
        className="relative py-20 md:py-28 border-t border-[#303A48] bg-[#11151C] scroll-mt-24"
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              VIP + free reservation
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Reserve your<br />
              <span className="text-[#D83A50]">place in line.</span>
            </h2>
            <p className="text-[#A5AFBD] text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
              Reserving also gets you the free <strong className="text-white">7-Day Dopamine Reset</strong> guide —
              seven days of small, physical resets you can start tonight, before your Ring even ships.
            </p>
          </div>

          {/* Risk reversal */}
          <div className="rounded-3xl border border-[#35C98A]/40 bg-[#35C98A]/10 px-7 py-7 md:px-10 text-center space-y-2">
            <p className="text-xl md:text-2xl font-display font-black text-white leading-snug">
              Free to reserve — or $1 VIP, refundable any time.
            </p>
            <p className="text-sm md:text-base text-[#A5AFBD] font-light leading-relaxed max-w-3xl mx-auto">
              Kickstarter is all-or-nothing — if the campaign doesn&apos;t fund, you pay nothing.
              The VIP deposit is refunded in full when you pledge, or any time you ask before
              launch. And you can leave the line any time with one click in any email we send.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map((s) => (
              <div
                key={s.step}
                className="p-7 rounded-3xl border border-[#303A48] bg-[#080A0E] space-y-3"
              >
                <span className="text-3xl font-display font-black text-[#D83A50]">{s.step}</span>
                <h3 className="text-lg font-display font-bold text-white leading-snug">{s.title}</h3>
                <p className="text-sm text-[#A5AFBD] font-light leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-[#303A48] bg-[#080A0E] p-7 sm:p-10 space-y-10 shadow-2xl">
            {/* Path choice — VIP or free */}
            <div className="space-y-5">
              <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase">
                0 · Choose your path
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPath("vip")}
                  className={`p-6 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    path === "vip"
                      ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_25px_rgba(255,64,90,0.15)]"
                      : "border-[#303A48] bg-[#11151C] hover:border-[#A5AFBD]/40"
                  }`}
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-black text-xl text-white">
                      VIP — $1 deposit
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#D83A50]/40 bg-[#D83A50]/15 text-[#D83A50] uppercase tracking-wider">
                      Recommended
                    </span>
                  </span>
                  <span className="text-sm text-[#A5AFBD] font-light block mt-3 leading-relaxed">
                    Priority place ahead of the free list, served first in wave order.
                    Fully refundable — back when you pledge, or any time you ask.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPath("free")}
                  className={`p-6 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    path === "free"
                      ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_25px_rgba(255,64,90,0.15)]"
                      : "border-[#303A48] bg-[#11151C] hover:border-[#A5AFBD]/40"
                  }`}
                >
                  <span className="font-display font-black text-xl text-white block">
                    Free — $0
                  </span>
                  <span className="text-sm text-[#A5AFBD] font-light block mt-3 leading-relaxed">
                    A real place in the line, after VIPs, in signup order. Nothing charged,
                    nothing held — just your email.
                  </span>
                </button>
              </div>

              {path === "vip" && !VIP_PAYMENT_LINK && (
                <p className="text-xs md:text-sm font-mono text-[#A5AFBD] leading-relaxed border-l-2 border-[#D83A50] pl-4">
                  VIP checkout opens shortly — reserve your VIP place now and we&apos;ll
                  email you the $1 payment link first, before it opens publicly.
                </p>
              )}
            </div>

            {/* Edition choice */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase">
                  1 · Choose your edition
                </h3>
                <span className="text-xs font-mono text-[#A5AFBD]">
                  {path === "vip" ? "VIP reservation" : "Free reservation"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setEdition("founder")}
                  className={`p-6 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    edition === "founder"
                      ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_25px_rgba(255,64,90,0.12)]"
                      : "border-[#303A48] bg-[#11151C] hover:border-[#A5AFBD]/40"
                  }`}
                >
                  <span className="font-display font-black text-xl text-white block">
                    Founder Edition — Wave Line
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#D83A50]/40 bg-[#D83A50]/15 text-[#D83A50] inline-block mt-2">
                    Aluminium · Numbered
                  </span>
                  <span className="text-sm text-[#A5AFBD] font-light block mt-3 leading-relaxed">
                    CNC aluminium, numbered Founder unit. Your place in line decides your
                    wave: first 10 at $89, next 100 at $109, then $199.
                  </span>
                  <span className="text-3xl font-display font-black text-[#D83A50] block mt-4">
                    $89–$199
                  </span>
                  <span className="text-[10px] font-mono text-[#778292] block mt-1">
                    by position · Est. delivery Jul 2027 · Shipping charged separately after the campaign
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setEdition("maker")}
                  className={`p-6 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    edition === "maker"
                      ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_25px_rgba(255,64,90,0.12)]"
                      : "border-[#303A48] bg-[#11151C] hover:border-[#A5AFBD]/40"
                  }`}
                >
                  <span className="font-display font-black text-xl text-white block">
                    {makerTier?.name ?? "Maker Edition — Nexus & App"}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#303A48] bg-[#080A0E] text-[#A5AFBD] inline-block mt-2">
                    {makerTier?.badge ?? "Same Brain · Printed Body"}
                  </span>
                  <span className="text-sm text-[#A5AFBD] font-light block mt-3 leading-relaxed">
                    The same brain and all six features in an assembled 3D-printed body.
                    $79 flat, unlimited — no line, no waves, it stays for the whole campaign.
                  </span>
                  <span className="text-3xl font-display font-black text-[#D83A50] block mt-4">
                    {makerTier?.price ?? "$79"}
                  </span>
                  <span className="text-[10px] font-mono text-[#778292] block mt-1">
                    flat, always · Est. delivery Jul 2027 · Shipping charged separately after the campaign
                  </span>
                </button>
              </div>
            </div>

            {/* Finish choice */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase">
                  2 · Choose your finish
                </h3>
                <span className="text-xs font-mono text-[#A5AFBD]">{finish.name}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {KICKSTARTER_FINISHES.map((f, i) => {
                  const isActive = selectedFinish === i;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFinish(i)}
                      className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_20px_rgba(255,64,90,0.15)]"
                          : "border-[#303A48] bg-[#11151C] hover:border-[#A5AFBD]/40"
                      }`}
                    >
                      <span className="flex items-center gap-2 mb-3">
                        <span
                          className="w-5 h-5 rounded-full border border-white/20 inline-block"
                          style={{ backgroundColor: f.color }}
                        />
                        <span
                          className="w-2.5 h-2.5 rounded-full inline-block"
                          style={{ backgroundColor: f.accent }}
                        />
                      </span>
                      <span className="font-display font-bold text-base text-white leading-snug block">
                        {f.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-sm text-[#A5AFBD] font-light leading-relaxed border-l-2 border-[#D83A50] pl-4">
                {finish.desc}
              </p>
              {edition === "maker" && (
                <p className="text-sm text-[#778292] font-light leading-relaxed">
                  Finishes are a Founder Edition choice — the Maker Edition is a 3D-printed
                  body. Your finish pick is kept on file in case you move up to aluminium.
                </p>
              )}
            </div>

            {/* Email form */}
            <div className="space-y-5 border-t border-[#303A48] pt-10">
              <h3 className="text-2xl md:text-3xl font-display font-black text-white uppercase">
                3 · Hold your place
              </h3>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-sm font-mono text-[#A5AFBD] uppercase tracking-widest">
                  Your reservation · {finish.name}
                </span>
                <span className="font-display font-bold text-lg text-white">{selectedTierName}</span>
                <span className="text-sm font-mono font-bold text-[#D83A50]">{selectedPrice}</span>
              </div>

              {submitted ? (
                <div className="space-y-4 p-8 rounded-2xl border border-[#35C98A]/30 bg-[#35C98A]/10 text-center">
                  <CheckCircle2 size={40} className="text-[#35C98A] mx-auto" />
                  <h4 className="text-2xl font-display font-black text-white">
                    {path === "vip"
                      ? VIP_PAYMENT_LINK
                        ? "Your VIP place is held — one step left."
                        : "You're on the VIP list."
                      : "Your place is held."}
                  </h4>
                  <p className="text-sm md:text-base text-[#A5AFBD] font-light leading-relaxed max-w-xl mx-auto">
                    We recorded{" "}
                    <span className="font-mono text-white font-semibold">{email}</span> in
                    signup order for the{" "}
                    <span className="text-white font-semibold">{selectedTierName}</span> (
                    {finish.name}).{" "}
                    {path === "vip" ? (
                      VIP_PAYMENT_LINK ? (
                        <>
                          Your VIP place stands ahead of the free list. Complete the $1
                          deposit below to lock it — it is refunded in full when you pledge
                          on launch day, or any time you ask.
                        </>
                      ) : (
                        <>
                          You&apos;re on the VIP list — the $1 payment link lands in your
                          inbox before it opens publicly. VIPs are served first, ahead of
                          the free list, and your deposit will be refunded in full when
                          you pledge on launch day.
                        </>
                      )
                    ) : (
                      <>
                        On launch day we email the line first, in order — you will get
                        your own window to claim your wave price before it opens to
                        everyone. Nothing has been charged.
                      </>
                    )}
                  </p>
                  {path === "vip" && VIP_PAYMENT_LINK && (
                    <div className="space-y-2.5">
                      <a
                        href={VIP_PAYMENT_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent("vip_cta_click", { location: "success" })}
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-display font-black uppercase tracking-wide text-base md:text-lg text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.4)]"
                      >
                        <span>Complete your $1 VIP deposit</span>
                        <ChevronRight size={22} />
                      </a>
                      <p className="text-xs font-mono text-[#A5AFBD]">
                        Your place is held for 24 hours — the deposit locks it.
                      </p>
                    </div>
                  )}
                  {path === "free" && (
                    <p className="text-sm md:text-base text-[#A5AFBD] font-light leading-relaxed max-w-xl mx-auto">
                      Want to jump ahead of the free list?{" "}
                      <a
                        href="#choose-path"
                        className="text-[#D83A50] font-semibold underline underline-offset-4"
                      >
                        Become a VIP — $1, fully refundable
                      </a>
                    </p>
                  )}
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

                  <div className="pt-5 mt-2 border-t border-[#303A48]/60 space-y-3">
                    <p className="text-sm font-display font-bold text-white">
                      Know someone who needs this?
                    </p>
                    <p className="text-xs text-[#A5AFBD] font-light leading-relaxed">
                      Send them the link — their place in line is theirs to hold, free, same
                      as yours. No rewards, no games; just pass it on.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <span className="font-mono text-xs text-[#A5AFBD] bg-[#080A0E] border border-[#303A48] rounded-xl px-4 py-3 break-all">
                        https://nexusring.tech/reserve
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs tracking-wide text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 cursor-pointer shrink-0"
                      >
                        <Copy size={14} />
                        <span>{copied ? "Link copied!" : "Copy link"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMessage && (
                    <div className="p-4 rounded-xl border border-red-500/40 bg-red-500/10 text-red-200 text-sm flex items-start gap-2">
                      <AlertCircle size={17} className="shrink-0 text-red-400 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        className="w-full bg-[#11151C] border border-[#303A48] rounded-xl px-5 py-4 text-white placeholder-[#475569] focus:outline-none focus:border-[#D83A50] text-base font-mono transition-colors"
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
                        className="w-full bg-[#11151C] border border-[#303A48] rounded-xl px-5 py-4 text-white placeholder-[#475569] focus:outline-none focus:border-[#D83A50] text-base font-mono transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 md:py-6 rounded-2xl font-display font-black uppercase tracking-wide text-lg md:text-xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span>Holding your place...</span>
                    ) : (
                      <>
                        <span>
                          {path === "vip" ? "Hold my VIP place" : "Reserve my place — free"}
                        </span>
                        <ChevronRight size={22} />
                      </>
                    )}
                  </button>

                  {path === "vip" ? (
                    <p className="text-xs md:text-sm text-[#778292] font-light leading-relaxed text-center">
                      No payment is taken on this page.{" "}
                      {VIP_PAYMENT_LINK
                        ? "You complete the $1 deposit right after — your place is held for 24 hours."
                        : "VIP checkout opens shortly — we'll email you the $1 payment link first."}{" "}
                      The $1 is fully refundable any time.
                    </p>
                  ) : (
                    <p className="text-xs md:text-sm text-[#778292] font-light leading-relaxed text-center">
                      No payment, no deposit, nothing charged today. You pay only if you
                      pledge on Kickstarter — and Kickstarter charges only if the campaign
                      funds.
                    </p>
                  )}
                  <p className="text-xs md:text-sm text-[#778292] font-light leading-relaxed text-center">
                    Your reservation includes the free <span className="text-[#A5AFBD]">7-Day Dopamine Reset</span> guide —
                    we&apos;ll email it to you.
                  </p>
                  <p className="text-[11px] font-mono text-[#778292] text-center tracking-wide">
                    Launch emails only. No spam. We never sell data.
                  </p>
                </form>
              )}

              <div className="space-y-2 pt-2 text-sm font-mono text-[#A5AFBD]">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#35C98A]" />
                  <span>VIP $1 deposit — fully refundable · Free reservation · Cancel anytime by unsubscribing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Info size={16} className="text-[#D83A50]" />
                  <span>Est. hardware delivery Jul 2027 · Shipping charged separately after the campaign</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ 9. FAQ ════════════════ */}
      <section className="relative py-20 md:py-28 border-t border-[#303A48]">
        <div className="max-w-[900px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono text-[#D83A50] uppercase tracking-widest block">
              Questions
            </span>
            <h2 className="text-4xl sm:text-6xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
              Before you ask.
            </h2>
          </div>

          <div className="space-y-4">
            {[...EXTRA_FAQS, ...KICKSTARTER_FAQS].map((faq) => (
              <div
                key={faq.q}
                className="p-7 rounded-2xl border border-[#303A48] bg-[#11151C] space-y-2.5"
              >
                <h3 className="text-lg md:text-xl font-display font-bold text-white">{faq.q}</h3>
                <p className="text-sm md:text-base text-[#A5AFBD] font-light leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ 10. FINAL CTA ════════════════ */}
      <section className="relative py-24 md:py-36 border-t border-[#303A48] bg-[#11151C]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center space-y-10">
          <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-display font-black tracking-tighter text-white uppercase leading-[0.95]">
            Less Scroll.
            <br />
            <span className="text-[#D83A50]">More Life.</span>
          </h2>
          <p className="text-[#A5AFBD] text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            The line is forming now. The first ten places pay $89. Everyone after pays more.
            Your place costs nothing to hold.
          </p>
          <a
            href="#reserve-form"
            onClick={() => trackEvent("reserve_cta_click", { location: "final" })}
            className="inline-flex items-center gap-3 px-10 py-5 md:px-14 md:py-6 rounded-2xl font-display font-black uppercase tracking-wide text-lg md:text-2xl text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_45px_rgba(255,64,90,0.4)]"
          >
            <span>Reserve my place — free</span>
            <ChevronRight size={26} />
          </a>
          <p className="text-xs font-mono text-[#778292]">
            Nexus Ring · Kickstarter Prelaunch January 1, 2027 · Windows · macOS · Linux · Android · Zero subscriptions
          </p>
        </div>
      </section>

      {/* ════════════════ STANDALONE FOOTER ════════════════ */}
      <footer className="border-t border-[#303A48] px-4 py-8 pb-28 md:pb-8">
        <p className="text-center text-xs font-mono text-[#778292]">
          © 2026 Nexus Ring · Less Scroll. More Life.
        </p>
      </footer>

      {/* ════════════════ STICKY CTA ════════════════ */}
      <div className="fixed inset-x-0 bottom-0 md:bottom-auto md:top-20 z-40 border-t md:border-t-0 md:border-b border-[#303A48] bg-[#080A0E]/95 backdrop-blur px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="max-w-[1300px] mx-auto flex items-center justify-between gap-4">
          <p className="hidden sm:block text-xs md:text-sm font-mono text-[#A5AFBD] tracking-wide">
            <span className="text-white font-bold">NEXUS RING</span> · First 10 @ $89 · Maker $79 flat
          </p>
          <a
            href="#reserve-form"
            onClick={() => trackEvent("reserve_cta_click", { location: "sticky" })}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 rounded-xl font-display font-black uppercase tracking-wide text-sm md:text-base text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_25px_rgba(255,64,90,0.35)]"
          >
            <span>Reserve my place — free</span>
            <ChevronRight size={18} />
          </a>
        </div>
      </div>
    </main>
  );
}
