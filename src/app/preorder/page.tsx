"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  Info,
} from "lucide-react";
import {
  KICKSTARTER_FINISHES,
  KICKSTARTER_TIERS,
} from "@/lib/kickstarter-data";

export default function PreorderPage() {
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [selectedTier, setSelectedTier] = useState(3); // $109 Kickstarter Special: Founder Edition (Featured) default

  const finish = KICKSTARTER_FINISHES[selectedFinish];
  const tier = KICKSTARTER_TIERS[selectedTier];

  return (
    <main className="min-h-screen bg-[#080A0E] text-[#F5F6F8] font-sans pt-32 pb-32 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#303A48_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* HERO SECTION */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-16 text-center">
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#35C98A]/40 bg-[#35C98A]/10 text-[#35C98A] text-[11px] font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#35C98A]" />
            First Production Run · Early Access Waitlist Open
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tighter leading-[1.0] text-white">
            CHOOSE YOUR<br />
            <span className="text-[#D83A50]">NEXUS RING EDITION.</span>
          </h1>

          <p className="text-[#A5AFBD] text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Compare the Maker Edition and the Founder Edition waves. Choose between{" "}
            <strong className="text-white">Day (Silver)</strong> or{" "}
            <strong className="text-white">Night (Obsidian Black)</strong> metal-body finishes on the Founder Edition (the Maker Edition is 3D-printed). Every edition includes lifetime core desktop (Windows, macOS, Linux) and Android & iOS apps with zero mandatory subscription. Join the waitlist below to reserve your priority spot and receive production logs on Discord.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1B222D] border border-[#303A48] text-xs font-mono text-[#A5AFBD]">
            <Info size={14} className="text-[#D83A50]" />
            <span>
              Finish is confirmed prior to fulfillment. Estimated hardware delivery Jul 2027. Early access updates posted to Discord.
            </span>
          </div>
        </div>
      </section>

      {/* CONFIGURATOR & PLEDGE PANEL */}
      <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Configurator (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Finish Selection */}
            <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
                    Step 01
                  </span>
                  <h3 className="text-xl font-display font-bold text-white">
                    Choose Hardware Finish
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#A5AFBD]">{finish.name}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {KICKSTARTER_FINISHES.map((f, i) => {
                  const isActive = selectedFinish === i;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFinish(i)}
                      className={`p-4 rounded-2xl border text-left transition-all duration-200 relative overflow-hidden cursor-pointer ${isActive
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
            </div>

            {/* 2. Official Edition & Tier Selection */}
            <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#D83A50] uppercase tracking-widest block">
                    Step 02
                  </span>
                  <h3 className="text-xl font-display font-bold text-white">
                    Select Your Edition
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#35C98A]">Reserved Pricing</span>
              </div>

              <div className="space-y-3">
                {KICKSTARTER_TIERS.map((t, i) => {
                  const isActive = selectedTier === i;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTier(i)}
                      className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${isActive
                          ? "border-[#D83A50] bg-[#1B222D] shadow-[0_0_20px_rgba(255,64,90,0.1)]"
                          : "border-[#303A48] bg-[#080A0E] hover:border-[#A5AFBD]/40"
                        }`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display font-bold text-base text-white">
                            {t.name}
                          </span>
                          <span
                            className={`text-[9px] font-mono px-2 py-0.5 rounded border ${t.featured
                                ? "border-[#D83A50]/40 bg-[#D83A50]/15 text-[#D83A50]"
                                : "border-[#303A48] bg-[#11151C] text-[#A5AFBD]"
                              }`}
                          >
                            {t.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#A5AFBD] font-light">{t.description}</p>
                        <p className="text-[10px] font-mono text-[#778292] pt-1">
                          {t.limit} · Est. Delivery {t.delivery} · {t.shipping}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-lg font-mono font-bold text-[#D83A50] block">
                          {t.price}
                        </span>
                        {t.regularPrice && (
                          <span className="text-[10px] font-mono text-[#778292] line-through">
                            {t.regularPrice}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Summary, Direct Kickstarter Link & Update Signup (5 cols) */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="rounded-3xl border border-[#303A48] bg-[#11151C] p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="rounded-2xl overflow-hidden border border-[#303A48] bg-black">
                <Image
                  src={tier.image}
                  alt={tier.name}
                  width={680}
                  height={507}
                  className="w-full h-auto block"
                />
              </div>

              <div className="flex items-center justify-between border-b border-[#303A48] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#A5AFBD] uppercase tracking-widest block">
                    Selected Edition · {finish.name}
                  </span>
                  <p className="font-display font-bold text-lg text-white">{tier.name}</p>
                </div>
                <span className="text-2xl font-mono font-bold text-[#D83A50]">{tier.price}</span>
              </div>

              <ul className="space-y-1.5 text-xs font-mono text-[#F5F6F8]">
                {tier.items.map((item) => (
                  <li key={item.label} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-[#35C98A] shrink-0 mt-0.5" />
                    <span>
                      {item.qty > 1 ? `${item.qty}× ` : ""}
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Waitlist Registration — reservations happen on /reserve */}
              <div className="border-t border-[#303A48] pt-5">
                <Link
                  href="/reserve"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-display font-black uppercase tracking-wide text-base md:text-lg text-white bg-[#D83A50] hover:bg-[#EB5268] transition-all duration-200 shadow-[0_0_35px_rgba(255,64,90,0.35)]"
                >
                  <span>Join Early Bird — Reserve Your Place</span>
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#303A48] text-xs font-mono text-[#A5AFBD]">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[#35C98A]" />
                  <span>Lifetime core desktop &amp; mobile apps · Zero subscription</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu size={14} className="text-[#D83A50]" />
                  <span>Built &amp; tested hardware · Est. delivery Jul 2027</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers size={14} className="text-[#A5AFBD]" />
                  <span>Metal-body USB-C dock · No lithium-ion battery degradation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
