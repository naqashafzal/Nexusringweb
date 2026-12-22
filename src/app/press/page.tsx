"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Film,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  KICKSTARTER_CAMPAIGN,
  KICKSTARTER_ENVIRONMENTAL,
  KICKSTARTER_TIERS,
} from "@/lib/kickstarter-data";

const PRESS_PITCH = `Software website blockers and focus apps live inside the exact screen causing distraction—and can be disabled in two clicks while charging $40–$100/year in recurring subscriptions. Nexus Ring moves the decision to focus into the physical world: a wired USB-C metal-body desk dock with four recessed mode wells (Deep Work, Creative, Meeting, Break) and a weighted magnetic totem detected via contactless Hall-effect sensors. Dropping the totem launches your work tools, filters YouTube Shorts/recommendations and Reddit/X feeds (while keeping direct tutorials and search accessible), and syncs permission-based focus shielding and Do Not Disturb to your paired phone (Android or iPhone) over your local network—100% locally with zero mandatory subscriptions.`;

const LIVE_DEMO_GIFS = [
  {
    title: "Windows App + Hardware: 4 Modes Live",
    file: "/images/kickstarter/ks-live-modes-demo.gif",
    filename: "nexus-ring-live-modes-demo.gif",
  },
  {
    title: "Real App: Deep Work Blocks Sites & Starts Sprint",
    file: "/images/kickstarter/ks-live-deep-work-app.gif",
    filename: "nexus-ring-live-deep-work-app.gif",
  },
  {
    title: "Real App: 3D CAD + Nexus Shield & Flow",
    file: "/images/kickstarter/ks-live-cad-workflow.gif",
    filename: "nexus-ring-live-cad-workflow.gif",
  },
];

const PRODUCT_MEDIA = [
  { title: "DAY silver and white (CAD-based design render)", file: "/images/campaign/01-deep-work-day.svg", filename: "nexus-day-desk-render.webp", width: 1536, height: 1024 },
  { title: "NIGHT matte black (CAD-based design render)", file: "/images/campaign/02-deep-work-night.svg", filename: "nexus-night-desk-render.webp", width: 1536, height: 1024 },
  {
    "file": "/images/campaign/03-creative-day.svg",
    "title": "Photograph of the working Nexus Ring prototype, docked beside a keyboard",
    "width": 1600,
    "height": 900,
    "filename": "nexus-desk-angle-lit.webp"
  },
  {
    "file": "/images/campaign/06-without-totem-day.svg",
    "title": "Top-down photograph of the unlit Nexus Ring prototype with the magnetic totem docked",
    "width": 1600,
    "height": 900,
    "filename": "nexus-unlit-totem-docked.webp"
  },
  {
    "file": "/images/campaign/03-creative-day.svg",
    "title": "DAY silver and white finish (CAD reference)",
    "width": 1350,
    "height": 1012,
    "filename": "nexus-nexus-day-cad.webp"
  },
  {
    "file": "/images/campaign/04-creative-night.svg",
    "title": "NIGHT black finish (CAD reference)",
    "width": 1350,
    "height": 1012,
    "filename": "nexus-nexus-night-cad.webp"
  },
  {
    "file": "/images/proof/pcb-cad.webp",
    "title": "CAD view of the Nexus Ring PCB with headers, buzzer and USB-C connector",
    "width": 1300,
    "height": 975,
    "filename": "nexus-pcb-cad.webp"
  },
  {
    "file": "/images/proof/four-modes.svg",
    "title": "Four configurable modes: Deep Work, Creative, Meeting and Break",
    "width": 960,
    "height": 540,
    "filename": "nexus-four-modes.svg"
  },
  {
    "file": "/images/proof/cue-flow.svg",
    "title": "Design diagram: choose a mode, dock the totem, and apply your saved workspace settings",
    "width": 960,
    "height": 540,
    "filename": "nexus-cue-flow.svg"
  },
  {
    "file": "/images/proof/desk-pairing.svg",
    "title": "Connection diagram: USB-C dock to desktop, with optional sync to a paired phone",
    "width": 960,
    "height": 540,
    "filename": "nexus-desk-pairing.svg"
  },
  {
    "title": "DAY ring without totem (CAD reference)",
    "file": "/images/campaign/01-deep-work-day.svg",
    "filename": "nexus-day-ring-cad.webp",
    "width": 1200,
    "height": 900
  },
  {
    "title": "NIGHT ring without totem (CAD reference)",
    "file": "/images/campaign/02-deep-work-night.svg",
    "filename": "nexus-night-ring-cad.webp",
    "width": 1200,
    "height": 900
  },
  {
    "title": "DAY totem (CAD reference)",
    "file": "/images/campaign/07-standalone-totem-macro.svg",
    "filename": "nexus-day-totem-cad.webp",
    "width": 1200,
    "height": 900
  },
  {
    "title": "NIGHT totem (CAD reference)",
    "file": "/images/campaign/07-standalone-totem-macro.svg",
    "filename": "nexus-night-totem-cad.webp",
    "width": 1200,
    "height": 900
  }
];

const BRAND_LOGOS = [
  {
    title: "Horizontal Wordmark (PNG)",
    file: "/branding/nexus-logo-horizontal.png",
    filename: "nexus-logo-horizontal.png",
  },
  {
    title: "Vertical Lockup (PNG)",
    file: "/branding/nexus-logo-vertical.png",
    filename: "nexus-logo-vertical.png",
  },
  {
    title: "Vector Emblem (SVG)",
    file: "/branding/nexus-emblem.svg",
    filename: "nexus-emblem.svg",
  },
  {
    title: "Emblem Mark (PNG)",
    file: "/branding/nexus-emblem.png",
    filename: "nexus-emblem.png",
  },
];

export default function PressPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyPitch = async () => {
    try {
      await navigator.clipboard.writeText(PRESS_PITCH);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  return (
    <main className="min-h-screen bg-[#080A0E] text-[#F5F6F8] font-sans pt-32 pb-32 overflow-x-hidden selection:bg-[#D83A50]/30 selection:text-white">
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#303A48_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* 1. HEADER */}
      <section className="relative max-w-[1100px] mx-auto px-6 md:px-12 mb-16">
        <div className="space-y-5 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#303A48] bg-[#11151C] text-[#A5AFBD] text-[11px] font-sans tracking-normal uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#35C98A]" />
            Official Press &amp; Creator Media Kit
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-semibold tracking-tight text-white leading-[0.98]">
            {KICKSTARTER_CAMPAIGN.title}
          </h1>

          <p className="text-base sm:text-lg text-[#A5AFBD] font-light leading-relaxed">
            {KICKSTARTER_CAMPAIGN.blurb}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/preorder"
              className="px-6 py-3 rounded-[4px] bg-[#D83A50] hover:bg-[#EB5268] text-white font-bold text-xs font-sans tracking-wide inline-flex items-center gap-2 transition-colors"
            >
              <span>Join Early Access Waitlist</span>
              <ArrowUpRight size={14} />
            </Link>
            <button
              type="button"
              onClick={handleCopyPitch}
              className="px-6 py-3 rounded-[4px] border border-[#303A48] bg-[#11151C] hover:border-[#D83A50] text-white font-sans text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {copied ? <Check size={14} className="text-[#35C98A]" /> : <Copy size={14} />}
              <span>{copied ? "Copied 1-Paragraph Pitch" : "Copy 1-Paragraph Pitch"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. FACT SHEET & PITCH */}
      <section className="relative max-w-[1100px] mx-auto px-6 md:px-12 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 p-6 rounded-[4px] border border-[#303A48] bg-[#11151C] space-y-4">
            <span className="text-[10px] font-sans text-[#D83A50] font-semibold block font-bold">
              Quick Facts
            </span>
            <dl className="space-y-3 text-xs font-sans">
              <div className="flex justify-between gap-4 border-b border-[#303A48]/70 pb-2">
                <dt className="text-[#778292]">CREATOR</dt>
                <dd className="text-white text-right">{KICKSTARTER_CAMPAIGN.creator}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#303A48]/70 pb-2">
                <dt className="text-[#778292]">LOCATION</dt>
                <dd className="text-white text-right">{KICKSTARTER_CAMPAIGN.location}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#303A48]/70 pb-2">
                <dt className="text-[#778292]">CATEGORY</dt>
                <dd className="text-white text-right">{KICKSTARTER_CAMPAIGN.category}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#303A48]/70 pb-2">
                <dt className="text-[#778292]">STATUS</dt>
                <dd className="text-[#35C98A] text-right font-bold">
                  Early Access Waitlist Open
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#303A48]/70 pb-2">
                <dt className="text-[#778292]">EST. DELIVERY</dt>
                <dd className="text-[#35C98A] text-right font-bold">
                  {KICKSTARTER_CAMPAIGN.estimatedDelivery}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#303A48]/70 pb-2">
                <dt className="text-[#778292]">PLATFORMS</dt>
                <dd className="text-white text-right">Win · macOS · Linux · Android · iOS</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#778292]">SUBSCRIPTION</dt>
                <dd className="text-[#35C98A] text-right font-bold">None (Lifetime Core Apps)</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 p-6 rounded-[4px] border border-[#303A48] bg-[#11151C] space-y-4">
            <span className="text-[10px] font-sans text-[#35C98A] font-semibold block font-bold">
              Editorial Summary
            </span>
            <p className="text-sm text-[#A5AFBD] leading-relaxed">{PRESS_PITCH}</p>
            <div className="p-4 rounded-[4px] border border-[#303A48] bg-[#080A0E] text-xs text-[#A5AFBD] leading-relaxed">
              <strong className="text-white block mb-1">Sustainability &amp; Longevity:</strong>
              {KICKSTARTER_ENVIRONMENTAL}
            </div>
            <div className="p-4 rounded-[4px] border border-[#303A48] bg-[#080A0E] text-xs text-[#A5AFBD] leading-relaxed flex items-start gap-2.5">
              <Sparkles size={15} className="text-[#D83A50] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Visual Labeling Transparency:</strong> Assets below are separated into{" "}
                <em>Real Working Prototype Photos</em>, <em>Live Prototype &amp; App Screen Recordings</em>, and{" "}
                <em>CAD references and explanatory diagrams</em> (production finishes may vary).
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REWARD TIERS TABLE */}
      <section className="relative max-w-[1100px] mx-auto px-6 md:px-12 mb-20">
        <h2 className="text-2xl font-display font-bold text-white mb-5">
          Planned Production Editions &amp; Kits
        </h2>
        <div className="rounded-[4px] border border-[#303A48] bg-[#11151C] overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-[#303A48] text-[#778292]">
                <th className="p-4">TIER</th>
                <th className="p-4">PRICE</th>
                <th className="p-4">LIMIT</th>
                <th className="p-4">INCLUDED</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#303A48] text-[#A5AFBD]">
              {KICKSTARTER_TIERS.map((t) => (
                <tr key={t.id}>
                  <td className="p-4 text-white font-bold">{t.name}</td>
                  <td className="p-4 text-[#D83A50] font-bold">
                    {t.price}
                    {t.regularPrice ? ` (Reg. ${t.regularPrice})` : ""}
                  </td>
                  <td className="p-4">{t.limit}</td>
                  <td className="p-4">
                    {t.items.map((i) => `${i.qty > 1 ? `${i.qty}× ` : ""}${i.label}`).join(" · ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. LIVE APP RECORDING & DEMO GIFS */}
      <section className="relative max-w-[1100px] mx-auto px-6 md:px-12 mb-20 space-y-6">
        <div className="flex items-center gap-2 text-[#35C98A] text-xs font-sans uppercase font-bold">
          <Film size={15} />
          <span>01 · Live App Recordings &amp; Demo GIFs</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LIVE_DEMO_GIFS.map((gif) => (
            <div
              key={gif.file}
              className="rounded-[4px] border border-[#303A48] bg-[#11151C] p-4 space-y-3 flex flex-col justify-between"
            >
              <div className="rounded-[4px] overflow-hidden bg-black border border-[#303A48]/60">
                <Image
                  src={gif.file}
                  alt={gif.title}
                  width={680}
                  height={383}
                  unoptimized
                  className="w-full h-auto block"
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-sans text-white font-semibold leading-snug">
                  {gif.title}
                </span>
                <a
                  href={gif.file}
                  download={gif.filename}
                  className="px-2.5 py-1.5 rounded-lg border border-[#303A48] bg-[#080A0E] hover:border-[#D83A50] text-[10px] font-sans text-white inline-flex items-center gap-1 shrink-0 transition-colors"
                >
                  <Download size={11} />
                  <span>GIF</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. DESIGN CONCEPT VISUALS & REWARD BANNERS */}
      <section className="relative max-w-[1100px] mx-auto px-6 md:px-12 mb-20 space-y-6">
        <div className="flex items-center gap-2 text-[#D83A50] text-xs font-sans uppercase font-bold">
          <Layers size={15} />
          <span>03 · Prototype photos, CAD references &amp; diagrams</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PRODUCT_MEDIA.map((img) => (
            <div
              key={img.file}
              className="rounded-[4px] border border-[#303A48] bg-[#11151C] p-4 space-y-3"
            >
              <div className="rounded-[4px] overflow-hidden bg-black border border-[#303A48]/60">
                <Image
                  src={img.file}
                  alt={img.title}
                  width={img.width}
                  height={img.height}
                  className="w-full h-auto block"
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-sans text-white font-semibold">{img.title}</span>
                <a
                  href={img.file}
                  download={img.filename}
                  className="px-3 py-1.5 rounded-lg border border-[#303A48] bg-[#080A0E] hover:border-[#D83A50] text-[11px] font-sans text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <Download size={12} />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BRAND LOGOS */}
      <section className="relative max-w-[1100px] mx-auto px-6 md:px-12 space-y-6">
        <h2 className="text-xl font-display font-bold text-white">04 · Brand Logos &amp; Marks</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {BRAND_LOGOS.map((logo) => (
            <div
              key={logo.file}
              className="rounded-[4px] border border-[#303A48] bg-[#11151C] p-5 flex flex-col items-center justify-between gap-4"
            >
              <div className="h-16 flex items-center justify-center">
                <Image
                  src={logo.file}
                  alt={logo.title}
                  width={160}
                  height={64}
                  className="max-h-14 w-auto object-contain"
                />
              </div>
              <div className="w-full space-y-2 text-center">
                <span className="text-[11px] font-sans text-[#A5AFBD] block">{logo.title}</span>
                <a
                  href={logo.file}
                  download={logo.filename}
                  className="w-full py-2 rounded-lg border border-[#303A48] bg-[#080A0E] hover:border-[#D83A50] text-[11px] font-sans text-white inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download size={12} />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
