"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BrainCircuit, FileText } from "lucide-react";

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#080A0E] text-[#F5F6F8] font-sans pt-32 pb-32 overflow-x-hidden selection:bg-[#D83A50]/30 selection:text-white">
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#303A48_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* 1. HERO */}
      <section className="relative max-w-[1000px] mx-auto px-6 md:px-12 mb-28 text-center">
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#303A48] bg-[#11151C] text-[#A5AFBD] text-[11px] font-sans tracking-normal uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D83A50]" />
            Cognitive Science &amp; Hypotheses
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-semibold tracking-tighter leading-[0.95] text-white">
            DESIGNING FOR FOCUS<br />
            <span className="text-[#A5AFBD]">IN A DISTRACTING WORLD.</span>
          </h1>
          <p className="text-[#A5AFBD] text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            The behavioral ideas, environmental psychology principles, and product hypotheses behind Nexus Ring—and what we are testing with real users.
          </p>
        </motion.div>
      </section>

      <figure className="relative mx-auto mb-16 max-w-3xl px-6">
        <Image src="/images/proof/cue-flow.svg" alt="Design diagram: choose a mode, dock the totem, and apply your saved workspace settings" width={960} height={540} className="h-auto w-full rounded-[4px] border border-[#303A48]" />
        <figcaption className="mt-3 text-sm text-[#A5AFBD]">The proposed interaction, not a measured result from a study.</figcaption>
      </figure>
      {/* 2. RESEARCH PRINCIPLES */}
      <section className="relative max-w-[1000px] mx-auto px-6 md:px-12 mb-28 space-y-8">
        {/* Context Switching */}
        <div className="p-8 border border-[#303A48] bg-[#11151C] rounded-[4px] space-y-4">
          <span className="nx-label block">Principle 01</span>
          <h3 className="text-2xl font-bold text-white">Context switching carries a high cognitive overhead.</h3>
          <p className="text-sm text-[#A5AFBD] leading-relaxed font-light">
            Switching repeatedly between work, browser feeds, team chats, and alerts fragments attention. Manual session preparation creates unnecessary decision fatigue before deep work even begins.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#080A0E] rounded-[4px] border border-[#303A48]">
              <h4 className="text-[#D83A50] font-bold mb-1 font-semibold text-[10px] tracking-normal font-sans">Design Principle</h4>
              <p className="text-xs text-white leading-relaxed">Reduce the number of manual clicks required to transition into a productive state.</p>
            </div>
            <div className="p-4 bg-[#080A0E] rounded-[4px] border border-[#303A48]">
              <h4 className="text-[#35C98A] font-bold mb-1 font-semibold text-[10px] tracking-normal font-sans">Nexus Implementation</h4>
              <p className="text-xs text-white leading-relaxed">One physical mode transition applies application, website, and notification rules simultaneously.</p>
            </div>
          </div>
        </div>

        {/* Physical Friction */}
        <div className="p-8 border border-[#303A48] bg-[#11151C] rounded-[4px] space-y-4">
          <span className="nx-label block">Principle 02</span>
          <h3 className="text-2xl font-bold text-white">Physical friction breaks impulsive digital habits.</h3>
          <p className="text-sm text-[#A5AFBD] leading-relaxed font-light">
            Digital software toggles can be closed in a fraction of a second. Nexus Ring introduces physical resistance: moving an intentional totem anchors the mental decision in the physical environment.
          </p>
          <div className="p-4 bg-[#080A0E] rounded-[4px] border border-[#303A48]">
            <h4 className="text-[#D83A50] font-bold mb-1 font-semibold text-[10px] tracking-normal font-sans">Behavioral Hypothesis</h4>
            <p className="text-xs text-white leading-relaxed">
              Exiting a focus mode should require an intentional physical movement rather than an accidental click.
            </p>
          </div>
        </div>

        {/* Work / Recovery Boundaries */}
        <div className="p-8 border border-[#303A48] bg-[#11151C] rounded-[4px] space-y-4">
          <span className="nx-label block">Principle 03</span>
          <h3 className="text-2xl font-bold text-white">Work boundaries protect recovery as much as focus.</h3>
          <p className="text-sm text-[#A5AFBD] leading-relaxed font-light">
            Focus systems should not only help users enter work; they should help users leave work. Break mode creates a tangible boundary that quiets work communications so rest remains restorative.
          </p>
        </div>
      </section>

      {/* 3. SCIENTIFIC HONESTY */}
      <section className="relative max-w-[800px] mx-auto px-6 md:px-12 mb-28 text-center bg-[#11151C] border border-[#303A48] p-8 rounded-[4px] space-y-3">
        <BrainCircuit className="mx-auto text-[#D83A50] mb-2" size={28} />
        <h4 className="text-white font-bold text-base">Ego Depletion &amp; Scientific Honesty</h4>
        <p className="text-xs text-[#A5AFBD] leading-relaxed font-light max-w-xl mx-auto">
          Academic research into willpower and ego depletion has shown mixed replication results. Nexus Ring does not make dogmatic claims that willpower is an exhaustible battery. Instead, it focuses on pragmatic workflow automation and environmental cues that reduce repetitive friction.
        </p>
      </section>

      {/* 4. WHAT WE ARE TESTING */}
      <section className="relative max-w-[1000px] mx-auto px-6 md:px-12 mb-28">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2 text-center">
          Questions Nexus Ring is testing with early users.
        </h2>
        <p className="text-xs text-[#A5AFBD] text-center mb-8">
          Hypotheses currently under validation in prototype feedback sessions.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs">
          {[
            "Does a physical totem reduce setup time before entering focus sessions?",
            "Do users switch into Deep Work more consistently with physical anchors?",
            "Which automation actions provide the highest perceived value to developers?",
            "Does physical resistance reduce impulsive mid-session tab switching?",
            "Do users prefer strict local enforcement or advisory notifications?",
            "Does Break mode effectively improve work/recovery separation?",
            "Which ambient LED light behaviors communicate mode state most clearly?",
            "Does the physical interface maintain long-term utility once novelty fades?",
          ].map((q, i) => (
            <div key={i} className="p-4 bg-[#11151C] border border-[#303A48] rounded-[4px] text-[#F5F6F8]">
              {q}
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHITEPAPER NOTICE */}
      <section className="relative max-w-[800px] mx-auto px-6 md:px-12 mb-28 text-center bg-[#11151C] border border-[#303A48] p-10 rounded-[4px] space-y-4">
        <FileText size={32} className="mx-auto text-[#D83A50]" />
        <h3 className="text-xl font-bold text-white">Whitepaper &amp; Bibliography in Progress</h3>
        <p className="text-xs text-[#A5AFBD] leading-relaxed max-w-md mx-auto font-light">
          We are compiling our experimental test data, design principles, and literature references into a public engineering paper.
        </p>
        <button
          type="button"
          disabled
          className="px-6 py-2.5 rounded-[4px] border border-[#303A48] text-[#A5AFBD] font-sans text-xs opacity-60 cursor-not-allowed"
        >
          Whitepaper Publication (Pending)
        </button>
      </section>

      {/* 6. CTA */}
      <section className="relative max-w-[900px] mx-auto px-6 md:px-12 text-center bg-[#11151C] border border-[#303A48] p-12 md:p-20 rounded-[4px]">
        <h2 className="text-3xl md:text-4xl font-display font-semibold text-white mb-4 uppercase tracking-tight">
          Help us test the hypotheses.
        </h2>
        <p className="text-sm md:text-base text-[#A5AFBD] mb-8 max-w-xl mx-auto font-light leading-relaxed">
          Nexus Ring is developed in public. Join early testing groups to help validate physical mode interactions and shape companion software profiles.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/reserve"
            className="px-8 py-4 rounded-[4px] bg-[#D83A50] text-white font-bold tracking-wide hover:bg-[#EB5268] transition-colors shadow-none cursor-pointer"
          >
            Join Early Testing List
          </Link>
          <Link
            href="/hardware"
            className="px-8 py-4 rounded-[4px] border border-[#303A48] text-white hover:border-[#D83A50] transition-colors font-sans text-sm flex items-center gap-2"
          >
            Explore Hardware Specs
          </Link>
        </div>
      </section>
    </main>
  );
}
