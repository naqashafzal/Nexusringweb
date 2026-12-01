"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import HardwareModesShowcase from "@/components/HardwareModesShowcase";
import ComingSoonModal from "@/components/ComingSoonModal";
import WaitlistForm from "@/components/WaitlistForm";
import {
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Cpu,
  Layers,
  ShieldCheck,
  Compass,
  HardDrive,
  CloudOff,
  Camera,
  CheckCircle2,
  Smartphone,
  Monitor,
  Globe,
} from "lucide-react";
import {
  KICKSTARTER_CAMPAIGN,
  KICKSTARTER_COMPATIBILITY,
  KICKSTARTER_FAQS,
  KICKSTARTER_TIERS,
} from "@/lib/kickstarter-data";

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>("Early Access");

  return (
    <main className="bg-[#080A0E] text-[#F5F6F8] font-sans overflow-x-hidden selection:bg-[#D83A50]/20 selection:text-white">
      {/* ════════════════ SECTION A: KICKSTARTER HERO ════════════════ */}
      <section className="relative w-full min-h-[92vh] flex flex-col justify-between pt-28 pb-16 px-6 md:px-12 max-w-[1500px] mx-auto overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(216,58,80,0.12)_0%,rgba(17,21,28,0.05)_50%,transparent_75%)] pointer-events-none blur-3xl z-0" />
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#303A48_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="relative z-20 text-center max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#35C98A]/40 bg-[#11151C]/90 backdrop-blur-md text-[#35C98A] text-[11px] font-mono tracking-widest uppercase shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#35C98A] animate-pulse" />
            <span>EARLY ACCESS WAITLIST ACTIVE · JOIN THE DISCORD COMMUNITY</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-black tracking-tight leading-[0.92] text-[#F5F6F8] uppercase">
              IT&apos;S NOT JUST A DEVICE.
            </h1>
            <p className="text-lg sm:text-2xl font-display font-bold text-[#D83A50] tracking-wider uppercase">
              IT&apos;S A SYSTEM BUILT TO FIGHT FOR YOUR FREEDOM.
            </p>
          </div>

          <p className="text-[#A5AFBD] text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            {KICKSTARTER_CAMPAIGN.blurb}
          </p>

          {/* Live Waitlist Email Capture */}
          <div className="pt-2 max-w-xl mx-auto w-full">
            <WaitlistForm
              tierName="Hero Early Access"
              source="/"
              buttonText="Join Waitlist"
              placeholder="Enter your email for early access..."
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="#rewards"
              className="px-6 py-3 rounded-full font-medium text-xs text-[#F5F6F8] hover:text-white border border-[#303A48] bg-[#11151C]/80 hover:border-[#A5AFBD] transition-all flex items-center gap-2"
            >
              <span>Explore Hardware Editions</span>
              <ChevronDown size={14} />
            </Link>
            <Link
              href="/hardware"
              className="px-6 py-3 rounded-full font-medium text-xs text-[#A5AFBD] hover:text-white border border-[#303A48] bg-[#080A0E] hover:border-[#A5AFBD] transition-all flex items-center gap-2"
            >
              <span>Hardware Specs</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <p className="text-[11px] font-mono text-[#778292] tracking-wider">
            Less Scroll. More Life. · Works on PC, Mac, Linux &amp; Android · Zero Subscriptions. Ever.
          </p>
        </div>

        {/* Official Kickstarter Hero Visual */}
        <div className="relative z-10 w-full max-w-5xl mx-auto my-8 p-2.5 sm:p-4 rounded-3xl border border-[#303A48] bg-[#11151C]/90 backdrop-blur-xl shadow-[0_0_80px_rgba(216,58,80,0.2)] transition-all duration-300 hover:border-[#D83A50]/50 group">
          <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-2 mb-3 border-b border-[#303A48]/80 text-xs font-mono text-[#A5AFBD] gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D83A50] animate-pulse" />
              <span className="text-[#F5F6F8] font-bold tracking-wider uppercase text-[11px] sm:text-xs">
                LESS SCROLL. MORE LIFE.
              </span>
            </div>
            <div className="flex items-center gap-3 text-[10px] sm:text-[11px] text-[#778292]">
              <span className="hidden md:inline">DAY (SILVER) &amp; NIGHT (OBSIDIAN BLACK)</span>
              <span className="text-[#35C98A] font-semibold">● KICKSTARTER PRELAUNCH — JAN 1, 2027</span>
              <span className="px-2 py-0.5 rounded bg-[#080A0E] border border-[#303A48] text-[#D83A50] font-bold">
                KICKSTARTER
              </span>
            </div>
          </div>

          <div className="relative w-full overflow-hidden rounded-2xl bg-[#080A0E] border border-[#303A48]/60">
            <Image
              src="/images/kickstarter/ks-fight-for-freedom.jpg"
              alt="It's not just a device. It's a system built to fight for your freedom — Nexus Ring"
              width={1024}
              height={576}
              priority
              quality={95}
              className="w-full h-auto block rounded-2xl group-hover:scale-[1.01] transition-transform duration-700 ease-out"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-3 mt-3 border-t border-[#303A48]/80 text-[10px] sm:text-[11px] font-mono text-[#A5AFBD] gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[#D83A50] font-bold uppercase">FOUR INTENTIONS:</span>
              <span className="text-[#F5F6F8]">DEEP WORK · CREATIVE · MEETING · BREAK</span>
            </div>
            <div className="text-[#778292] uppercase tracking-wider">
              DESKTOP + PHONE MOVE TOGETHER · ZERO SUBSCRIPTIONS
            </div>
          </div>
        </div>

        {/* Bottom Value Strip */}
        <div className="relative z-20 w-full grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#303A48]/80 max-w-5xl mx-auto">
          <div className="space-y-1 text-left">
            <p className="text-xs font-mono text-[#F5F6F8] font-bold">Choose. Dock. Begin.</p>
            <p className="text-[11px] font-mono text-[#778292] uppercase tracking-wider">
              One physical move breaks the scroll loop
            </p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-xs font-mono text-[#F5F6F8] font-bold">Keep Tutorials. Kill Traps.</p>
            <p className="text-[11px] font-mono text-[#778292] uppercase tracking-wider">
              Strips Shorts &amp; feeds, keeps search working
            </p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-xs font-mono text-[#F5F6F8] font-bold">Zero Subscriptions. Ever.</p>
            <p className="text-[11px] font-mono text-[#778292] uppercase tracking-wider">
              No $60/year apps holding focus hostage
            </p>
          </div>
          <div className="space-y-1 text-left">
            <p className="text-xs font-mono text-[#F5F6F8] font-bold">Rest Without Guilt</p>
            <p className="text-[11px] font-mono text-[#778292] uppercase tracking-wider">
              Lift the totem when you&apos;re truly done
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════ SECTION B: CHOOSE. DOCK. BEGIN. ════════════════ */}
      <section id="how-it-works" className="relative z-20 bg-[#11151C] py-28 border-y border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="max-w-2xl mb-16">
            <span className="eyebrow block">Time to Break Out of the Distraction Matrix</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-[#F5F6F8] mb-4">
              You&apos;re not lazy. The system is built to trap you.
            </h2>
            <p className="text-[#A5AFBD] text-lg leading-relaxed font-light">
              Every focus app lives inside the exact screen pulling your attention away — two tired clicks turn it off. <strong className="text-white">Nexus Ring</strong> puts a physical off-switch on your desk that <strong className="text-white">fights for your focus when your willpower is tired.</strong>
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Choose your intention.",
                desc: "Deep Work, Creative, Meeting, or Break — pick what actually matters right now instead of letting notifications decide your day.",
                tag: "Your Rules",
              },
              {
                step: "02",
                title: "Dock the magnetic totem.",
                desc: "One physical move opens your work tools and silences Shorts, social feeds, and phone noise — while keeping tutorials and search working.",
                tag: "Instant Shift",
              },
              {
                step: "03",
                title: "Lift off when you're done.",
                desc: "When the work is over, lift the totem off. Clear boundaries so your rest actually feels like real rest.",
                tag: "True Freedom",
              },
            ].map((s, idx) => (
              <Reveal key={s.step} delay={idx * 0.1}>
                <div className="p-8 rounded-3xl border border-[#303A48] bg-[#1B222D] h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-2xl font-display font-black text-[#D83A50]">
                        {s.step}
                      </span>
                      <span className="text-[10px] font-mono tracking-widest text-[#778292] uppercase border border-[#303A48] px-2.5 py-1 rounded-full bg-[#080A0E]">
                        {s.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-bold text-[#F5F6F8] mb-3">
                      {s.title}
                    </h3>
                    <p className="text-sm text-[#A5AFBD] leading-relaxed font-light">{s.desc}</p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-[#303A48] text-[11px] font-mono text-[#35C98A]">
                    Less scroll. More life.
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Day & Night Showcase + Live Switching */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <Reveal className="p-5 rounded-3xl border border-[#303A48] bg-[#1B222D]/80 backdrop-blur-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#A5AFBD] mb-3">
                  <span className="text-[#35C98A] font-bold uppercase tracking-wider">
                    ● CHOOSE. DOCK. BEGIN.
                  </span>
                  <span>INSTANT MODE SWITCHING</span>
                </div>
                <div className="relative w-full rounded-2xl overflow-hidden border border-[#303A48] bg-black">
                  <Image
                    src="/images/kickstarter/ks-less-scroll-more-life.jpg"
                    alt="Nexus Ring Day Silver and Night Obsidian Black — Less Scroll. More Life."
                    width={680}
                    height={383}
                    className="w-full h-auto block"
                    unoptimized
                  />
                </div>
              </div>
              <p className="text-xs text-[#A5AFBD] leading-relaxed pt-2 border-t border-[#303A48]/60">
                <strong className="text-white">Real Prototype + Real Windows App Recording</strong> — switching live between Deep Work, Creative, Meeting, and Break modes.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="p-5 rounded-3xl border border-[#303A48] bg-[#1B222D]/80 backdrop-blur-sm space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#A5AFBD] mb-3">
                  <span className="text-[#35C98A] font-bold uppercase tracking-wider">
                    ● REAL WINDOWS APP RECORDING
                  </span>
                  <span>DEEP WORK + NEXUS FLOW</span>
                </div>
                <div className="relative w-full rounded-2xl overflow-hidden border border-[#303A48] bg-black">
                  <Image
                    src="/images/kickstarter/ks-live-deep-work-app.gif"
                    alt="Docking into Deep Work blocks distracting websites, launches work tools, and starts a Nexus Flow sprint"
                    width={680}
                    height={383}
                    className="w-full h-auto block"
                    unoptimized
                  />
                </div>
              </div>
              <p className="text-xs text-[#A5AFBD] leading-relaxed pt-2 border-t border-[#303A48]/60">
                <strong className="text-white">Real Windows App Recording</strong> — docking into Deep Work blocks distracting websites, launches your work tools, and starts a Nexus Flow sprint.
              </p>
            </Reveal>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <Reveal className="p-5 rounded-3xl border border-[#303A48] bg-[#1B222D]/80 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#A5AFBD] mb-3">
                  <span className="text-[#D83A50] font-bold uppercase tracking-wider">
                    ● REAL PROTOTYPE
                  </span>
                  <span>DOCK TO CLEAR DIGITAL NOISE</span>
                </div>
                <div className="relative w-full rounded-2xl overflow-hidden border border-[#303A48] bg-black">
                  <Image
                    src="/images/kickstarter/ks-dock-totem-clear-noise.gif"
                    alt="Dock the magnetic totem to clear digital noise and start your configured focus session"
                    width={680}
                    height={383}
                    className="w-full h-auto block"
                    unoptimized
                  />
                </div>
              </div>
              <p className="text-xs text-[#A5AFBD] leading-relaxed pt-2 border-t border-[#303A48]/60">
                Dock the magnetic totem to clear digital noise and start your configured focus session.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="p-5 rounded-3xl border border-[#303A48] bg-[#1B222D]/80 space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#A5AFBD] mb-3">
                  <span className="text-[#35C98A] font-bold uppercase tracking-wider">
                    ● REAL PROTOTYPE · PHONE &amp; DESK
                  </span>
                  <span>ANDROID SYNC</span>
                </div>
                <div className="relative w-full rounded-2xl overflow-hidden border border-[#303A48] bg-black">
                  <Image
                    src="/images/kickstarter/ks-live-phone-sync.gif"
                    alt="Docking the totem silences distracting social and video feeds across your paired phone and desk"
                    width={680}
                    height={383}
                    className="w-full h-auto block"
                    unoptimized
                  />
                </div>
              </div>
              <p className="text-xs text-[#A5AFBD] leading-relaxed pt-2 border-t border-[#303A48]/60">
                Docking the totem silences distracting social and video feeds across your paired Android phone and desk.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════════ BRAND MANIFESTO + MADE TO TAKE YOUR MIND BACK ════════════════ */}
      <section className="relative z-20 bg-[#080A0E] py-28 border-b border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6 text-left">
            <span className="eyebrow block">Keep the Tutorial. Lose the Rabbit Hole.</span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-[#F5F6F8] uppercase leading-[1.05]">
              You Can&apos;t Fight a Trillion-Dollar Algorithm With Willpower.
            </h2>
            <div className="space-y-3 text-[#A5AFBD] text-base leading-relaxed">
              <p className="border-b border-[#303A48]/80 pb-2.5">
                <strong className="text-white">Purposeful browsing:</strong> The Nexus browser extension hides supported YouTube recommendations &amp; Shorts, Reddit, and X feeds while keeping search and direct videos available.
              </p>
              <p className="border-b border-[#303A48]/80 pb-2.5">
                <strong className="text-white">Mobile companion (Android):</strong> Local pairing, an approved-app launcher, and permission-based focus shielding and Do Not Disturb.
              </p>
              <p className="border-b border-[#303A48]/80 pb-2.5">
                <strong className="text-white">Nexus Flow:</strong> Break projects into tasks, anchor a 15–90 minute timed sprint, capture stray thoughts in the scratchpad, and keep Markdown notes close.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/campaign"
                className="px-6 py-3 rounded-full text-xs font-mono text-[#D83A50] border border-[#D83A50]/40 hover:bg-[#D83A50]/10 transition-colors flex items-center gap-2"
              >
                <span>Read the Full Development Story</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/digital-distraction"
                className="px-6 py-3 rounded-full text-xs font-mono text-[#A5AFBD] border border-[#303A48] hover:border-[#A5AFBD] hover:text-white transition-colors"
              >
                Why Software Blockers Fail
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-6 space-y-6">
            <div className="relative rounded-3xl border border-[#303A48] bg-[#11151C] p-3 sm:p-4 shadow-2xl group">
              <div className="relative w-full rounded-2xl overflow-hidden bg-[#080A0E] border border-[#303A48]/60">
                <Image
                  src="/images/infographic-trillion-dollar-algorithm.jpg"
                  alt="You Can't Fight a Trillion-Dollar Algorithm With Willpower - Nexus Ring Infographic"
                  width={1200}
                  height={896}
                  className="w-full h-auto block rounded-2xl group-hover:scale-[1.01] transition-transform duration-700"
                />
              </div>
              <div className="p-3 bg-[#11151C] flex items-center justify-between text-[11px] font-mono text-[#A5AFBD]">
                <span className="text-[#D83A50] font-bold">PHYSICAL INTENT</span>
                <span>DESIGN CONCEPT VISUALIZATION</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════════════════ THE BRAIN LAYER + SIX FEATURES ════════════════ */}
      <section className="relative z-20 bg-[#080A0E] py-28 border-b border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-14">
          <Reveal className="max-w-3xl space-y-6">
            <span className="eyebrow block">The Brain Layer</span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-[#F5F6F8] uppercase leading-[1.05]">
              They used brain science to trap you. We used brain science to set you free.
            </h2>
            <div className="space-y-3 text-[#A5AFBD] text-base leading-relaxed">
              <p>
                The feeds stealing your hours were not designed by accident. A trillion-dollar attention industry
                studied the brain — dopamine, novelty, the next hit always one swipe away — and built machines with
                no ending. So we sat with neurologists and brain scientists and did the same work in reverse:
                we reverse-engineered how the trap works, step by step, and built Nexus backwards from the answers.
              </p>
            </div>
            <div className="space-y-3 text-[#A5AFBD] text-base leading-relaxed">
              <p className="border-b border-[#303A48]/80 pb-2.5">
                <strong className="text-white">The next hit is one swipe away</strong> — so Nexus strips the feed itself. No feed, no next swipe.
              </p>
              <p className="border-b border-[#303A48]/80 pb-2.5">
                <strong className="text-white">The trap fires before you think</strong> — so one honest question sits between the impulse and the hit.
              </p>
              <p className="border-b border-[#303A48]/80 pb-2.5">
                <strong className="text-white">Scrolling never ends</strong> — so every Nexus session has a beginning and an end your brain can feel: finished.
              </p>
              <p className="border-b border-[#303A48]/80 pb-2.5">
                <strong className="text-white">Willpower is one brain against a system</strong> — so Nexus moves the fight off your brain and onto your desk: a physical ring, a physical boundary.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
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
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="h-full p-6 rounded-2xl border border-[#303A48] bg-[#11151C] space-y-3">
                  <span className="text-[10px] font-mono text-[#D83A50] tracking-widest">
                    FEATURE 0{i + 1}
                  </span>
                  <h3 className="text-base font-display font-bold text-white leading-snug">{f.title}</h3>
                  <p className="text-xs text-[#A5AFBD] leading-relaxed">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ SECTION C: FOUR OPERATING MODES ════════════════ */}
      <section id="modes" className="relative z-20 bg-[#11151C] py-28 border-b border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-12">
          <Reveal className="max-w-2xl">
            <span className="eyebrow block">Four Modes. Your Rules.</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-[#F5F6F8] mb-4">
              One desk. Four ways to take control.
            </h2>
            <p className="text-[#A5AFBD] text-lg leading-relaxed font-light">
              Configure apps to launch, close, or remain available, with supported website, notification, audio, theme, and wallpaper controls for <strong className="text-white">Deep Work, Creative, Meeting, and Break</strong>.
            </p>
          </Reveal>

          <Reveal className="rounded-3xl border border-[#303A48] bg-[#080A0E] p-3 sm:p-4 shadow-2xl">
            <Image
              src="/images/kickstarter/ks-four-modes-rules.png"
              alt="Four Modes. Your Rules — Deep Work, Creative, Meeting, Break"
              width={680}
              height={383}
              className="w-full h-auto block rounded-2xl"
            />
          </Reveal>

          <HardwareModesShowcase />
        </div>
      </section>

      {/* ════════════════ DAY & NIGHT + LIVE APP SHOWCASE ════════════════ */}
      <section className="relative z-20 bg-[#080A0E] py-28 border-b border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="max-w-3xl mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#35C98A]/40 bg-[#35C98A]/10 text-[#35C98A] text-[11px] font-mono uppercase tracking-widest">
              <Camera size={13} />
              <span>DAY SILVER &amp; NIGHT OBSIDIAN BLACK · LIVE SOFTWARE</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-[#F5F6F8]">
              Less Scroll. More Life.
            </h2>
            <p className="text-[#A5AFBD] text-base sm:text-lg font-light leading-relaxed">
              Built and tested — launching our first production run on Kickstarter. The Founder Edition is CNC aluminium in Day (Silver) or Night (Obsidian Black); the Maker Edition brings the same brain in a 3D-printed body for $79.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <Reveal className="md:col-span-7 flex flex-col">
              <div className="h-full rounded-3xl border border-[#303A48] bg-[#11151C] overflow-hidden shadow-2xl relative group flex flex-col justify-between p-3 sm:p-4">
                <div className="relative w-full rounded-2xl overflow-hidden bg-black border border-[#303A48]/50">
                  <Image
                    src="/images/kickstarter/ks-hero-poster.png"
                    alt="Nexus Ring — A Physical Command Center for Digital Discipline"
                    width={1024}
                    height={576}
                    className="w-full h-auto block rounded-xl group-hover:scale-[1.01] transition-transform duration-700"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-[#080A0E] rounded-2xl border border-[#303A48] mt-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#35C98A] font-bold">● METAL-BODY USB-C DOCK</span>
                    <span className="text-[#778292]">ZERO BATTERY DEGRADATION</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-white">
                    A Physical Command Center for Digital Discipline
                  </h3>
                  <p className="text-xs text-[#A5AFBD] leading-relaxed">
                    Wired USB-C desk dock with weighted magnetic totem and 360° ambient LED ring, synchronizing workspace rules across desktop and paired mobile devices.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="md:col-span-5 grid grid-cols-1 gap-6">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-4 shadow-xl space-y-3">
                  <div className="rounded-2xl overflow-hidden bg-black border border-[#303A48]/50">
                    <Image
                      src="/images/kickstarter/ks-live-cad-workflow.gif"
                      alt="Real App Recording — Nexus Shield and Nexus Flow paired with a 3D CAD workflow"
                      width={680}
                      height={383}
                      unoptimized
                      className="w-full h-auto block"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white">Real 3D CAD + Nexus Flow Recording</h4>
                  <p className="text-[11px] text-[#A5AFBD] leading-snug">
                    Nexus Shield and Nexus Flow operating live alongside a real 3D CAD workflow.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-4 shadow-xl space-y-3">
                  <div className="rounded-2xl overflow-hidden bg-black border border-[#303A48]/50">
                    <Image
                      src="/images/hardware-custom-silicon.jpg"
                      alt="Custom hardware architecture engineered for tactile, low-latency desktop focus control"
                      width={1200}
                      height={896}
                      className="w-full h-auto block"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white">Custom Hardware Architecture</h4>
                  <p className="text-[11px] text-[#A5AFBD] leading-snug">
                    Contactless magnetic sensing in a durable metal-body USB-C enclosure.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ SECTION D: OFFICIAL KICKSTARTER REWARD TIERS ════════════════ */}
      <section id="rewards" className="relative z-20 bg-[#11151C] py-28 border-b border-[#303A48]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="eyebrow block">Planned Hardware Editions</span>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-[#F5F6F8]">
              Choose your Nexus Ring.
            </h2>
            <p className="text-[#A5AFBD] text-base font-light">
              Every tier includes lifetime core access to the desktop (Windows, macOS, Linux) and Android apps with zero mandatory subscription. Join the waitlist to receive priority access when batches open.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {KICKSTARTER_TIERS.map((tier) => (
              <Reveal key={tier.id}>
                <div
                  className={`h-full rounded-3xl border p-5 flex flex-col justify-between ${
                    tier.featured
                      ? "border-[#D83A50]/60 bg-[#1B222D] shadow-[0_0_30px_rgba(216,58,80,0.16)]"
                      : "border-[#303A48] bg-[#080A0E]"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="rounded-2xl overflow-hidden border border-[#303A48] bg-black">
                      <Image
                        src={tier.image}
                        alt={`${tier.price} ${tier.name}`}
                        width={680}
                        height={507}
                        className="w-full h-auto block"
                      />
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border mb-1.5 ${
                            tier.featured
                              ? "bg-[#D83A50]/15 text-[#D83A50] border-[#D83A50]/40"
                              : "bg-[#11151C] text-[#A5AFBD] border-[#303A48]"
                          }`}
                        >
                          {tier.badge}
                        </span>
                        <h3 className="text-lg font-display font-bold text-white leading-tight">
                          {tier.shortName}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-2xl font-display font-black text-white block">
                          {tier.price}
                        </span>
                        {tier.regularPrice && (
                          <span className="text-[10px] font-mono text-[#778292] line-through">
                            {tier.regularPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-[11px] font-mono text-[#A5AFBD]">
                      {tier.items.map((item) => (
                        <li key={item.label} className="flex items-start gap-1.5">
                          <CheckCircle2 size={13} className="text-[#35C98A] shrink-0 mt-0.5" />
                          <span>
                            {item.qty > 1 ? `${item.qty}× ` : ""}
                            {item.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#303A48] space-y-2">
                    <div className="text-[10px] font-mono text-[#778292]">
                      {tier.limit} · Est. {tier.delivery}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTier(tier.name);
                        setShowComingSoon(true);
                      }}
                      className={`w-full py-3 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        tier.featured
                          ? "bg-[#D83A50] text-white hover:bg-[#EB5268] shadow-[0_0_15px_rgba(216,58,80,0.3)]"
                          : "bg-[#1B222D] border border-[#303A48] text-white hover:border-[#D83A50]"
                      }`}
                    >
                      <span>Join Waitlist for {tier.shortName}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/campaign"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#A5AFBD] hover:text-white transition-colors"
            >
              <span>View full reward breakdown, 12 tool categories &amp; shipping details</span>
              <ChevronRight size={14} className="text-[#D83A50]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════ SECTION E: ECOSYSTEM, LOCAL PRIVACY & COMPATIBILITY ════════════════ */}
      <section className="relative z-20 bg-[#080A0E] py-28">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Reveal className="space-y-6">
              <span className="eyebrow block">Local Control &amp; Ownership</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-[#F5F6F8] leading-tight">
                100% Local Privacy.<br />Zero Subscriptions.
              </h2>
              <p className="text-[#A5AFBD] text-lg leading-relaxed font-light">
                Keep core configuration, tasks, and session records on your device. Use the core focus experience without enabling cloud AI—and every reward tier includes lifetime core app access with no mandatory Nexus subscription.
              </p>
              <div className="space-y-3 text-sm text-[#A5AFBD]">
                <div className="flex items-start gap-3">
                  <HardDrive size={18} className="text-[#35C98A] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#F5F6F8]">All Core Data Stays Local:</strong> Mode triggers, tasks, Markdown notes, focus audio, and session records execute directly on your devices.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CloudOff size={18} className="text-[#778292] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#F5F6F8]">Optional AI &amp; Integrations:</strong> Connect Gemini, OpenAI, or a local model endpoint, plus optional Google Calendar, Zoom, Notion, GitHub, Linear, Obsidian, Slack, Spotify, or Home Assistant.
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl border border-[#303A48] bg-[#11151C] flex items-center gap-3">
                  <Cpu size={18} className="text-[#D83A50] shrink-0" />
                  <span className="text-xs font-mono text-white">Metal-Body USB-C Dock</span>
                </div>
                <div className="p-4 rounded-2xl border border-[#303A48] bg-[#11151C] flex items-center gap-3">
                  <Compass size={18} className="text-[#35C98A] shrink-0" />
                  <span className="text-xs font-mono text-white">Magnetic Contactless Sensing</span>
                </div>
                <div className="p-4 rounded-2xl border border-[#303A48] bg-[#11151C] flex items-center gap-3">
                  <Layers size={18} className="text-[#F0B35A] shrink-0" />
                  <span className="text-xs font-mono text-white">Day Silver &amp; Night Black</span>
                </div>
                <div className="p-4 rounded-2xl border border-[#303A48] bg-[#11151C] flex items-center gap-3">
                  <ShieldCheck size={18} className="text-[#38BDF8] shrink-0" />
                  <span className="text-xs font-mono text-white">Soft / Strict / Lockdown</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="space-y-4">
              <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-3 shadow-xl">
                <Image
                  src="/images/kickstarter/ks-unified-ecosystem.jpg"
                  alt="Unified desk ecosystem connecting desktop PC and mobile companion"
                  width={680}
                  height={383}
                  className="w-full h-auto block rounded-2xl"
                />
              </div>
              <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-3 shadow-xl">
                <Image
                  src="/images/kickstarter/ks-local-control.jpg"
                  alt="100% Local Privacy — Zero Subscriptions Ever"
                  width={680}
                  height={383}
                  className="w-full h-auto block rounded-2xl"
                />
              </div>
            </Reveal>
          </div>

          {/* Compatibility at a glance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {KICKSTARTER_COMPATIBILITY.map((c, idx) => (
              <Reveal key={c.platform} delay={idx * 0.08}>
                <div className="h-full p-6 rounded-2xl border border-[#303A48] bg-[#11151C] space-y-3">
                  {idx === 0 && <Monitor size={22} className="text-[#D83A50]" />}
                  {idx === 1 && <Smartphone size={22} className="text-[#35C98A]" />}
                  {idx === 2 && <Globe size={22} className="text-[#38BDF8]" />}
                  <h3 className="text-base font-display font-bold text-white">{c.platform}</h3>
                  <p className="text-xs text-[#A5AFBD] leading-relaxed">{c.details}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ INTERACTIVE KICKSTARTER FAQ (ALL 8) ════════════════ */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="relative z-10 bg-[#11151C] py-28 border-t border-[#303A48]"
      >
        <div className="max-w-[900px] mx-auto px-6 md:px-12">
          <Reveal className="text-center mb-16 space-y-3">
            <span className="eyebrow block">Campaign Questions &amp; Answers</span>
            <h2
              id="faq-title"
              className="text-3xl md:text-4xl font-display font-bold tracking-tight text-[#F5F6F8]"
            >
              Frequently Asked Questions.
            </h2>
            <p className="text-[#A5AFBD] text-sm font-light">
              Exact answers matching our Kickstarter campaign terms, rewards, devices, and shipping.
            </p>
          </Reveal>

          <div className="space-y-3">
            {KICKSTARTER_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={item.q} delay={idx * 0.03}>
                  <div className="rounded-2xl border border-[#303A48] bg-[#080A0E] overflow-hidden transition-colors">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left text-[#F5F6F8] font-medium text-sm sm:text-base hover:text-[#A5AFBD] transition-colors gap-4 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display font-bold">{item.q}</span>
                      <ChevronDown
                        size={18}
                        className={`text-[#778292] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#D83A50]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-2 text-[#A5AFBD] text-xs sm:text-sm leading-relaxed border-t border-[#303A48]">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════ FINAL WAITLIST & DISCORD CTA ════════════════ */}
      <section className="relative z-10 bg-[#080A0E] py-32 text-center overflow-hidden border-t border-[#303A48]">
        <Reveal className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 space-y-6">
          <div className="flex justify-center mb-2">
            <Image
              src="/branding/nexus-logo-vertical.png"
              alt="Nexus Ring Vertical Mark"
              width={72}
              height={64}
              className="h-16 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
            />
          </div>
          <span className="eyebrow block">Early Access &amp; Community Waitlist</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-[#F5F6F8] leading-tight">
            Next: your desk.
          </h2>
          <p className="text-[#A5AFBD] text-base md:text-lg font-light max-w-lg mx-auto leading-relaxed">
            Join the waitlist to receive genuine prototype milestones, firmware downloads, and early production notice.
          </p>

          <div className="pt-2 w-full max-w-xl mx-auto">
            <WaitlistForm
              tierName="Footer Early Access"
              source="/#waitlist-footer"
              buttonText="Join Waitlist"
              placeholder="Enter your email address..."
            />
          </div>

          <p className="text-[#778292] text-xs font-mono tracking-widest pt-2">
            Free Early Access Waitlist · Works on PC, Mac, Linux &amp; Android · Zero Mandatory Subscription
          </p>
        </Reveal>
      </section>

      <ComingSoonModal isOpen={showComingSoon} onClose={() => setShowComingSoon(false)} tierName={selectedTier} />
    </main>
  );
}
