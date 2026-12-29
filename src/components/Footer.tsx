"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative z-[100] w-full pt-16 pb-12 border-t border-black/10 bg-[#F3EFE7] flex flex-col items-center justify-center pointer-events-auto text-black">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12 relative z-10 pointer-events-auto">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/branding/nexus-emblem.svg"
              alt="Nexus Ring Emblem"
              width={26}
              height={26}
              className="w-6 h-6 object-contain group-hover:scale-105 transition-transform"
            />
            <span className="font-nexus-brand font-bold tracking-wider text-base text-black lowercase">
              nexus ring
            </span>
          </Link>
          <p className="text-sm font-semibold text-black">
            A physical switch for your attention
          </p>
          <p className="text-[11px] font-light text-black/70 leading-relaxed max-w-[260px]">
            Drop the magnetic totem to launch your work apps and silence distractions across PC, Mac, Linux, Android &amp; iOS. No subscription.
          </p>
          <a
            href="https://www.nvidia.com/en-us/startups/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block w-[180px] max-w-full"
          >
            <Image
              src="/badges/nvidia-inception-program-badge.svg"
              alt="NVIDIA Inception Program member"
              width={500}
              height={216}
              className="h-auto w-full object-contain"
            />
          </a>
        </div>

        {/* Product Column */}
        <div className="flex flex-col gap-3">
          <h4 className="text-black font-semibold text-sm mb-2">
            Product
          </h4>
          <Link href="/#how-it-works" className="text-xs hover:text-black transition-colors">
            Choose. Dock. Work.
          </Link>
          <Link href="/product#modes" className="text-xs hover:text-black transition-colors">
            Four Operating Modes
          </Link>
          <Link href="/hardware" className="text-xs hover:text-black transition-colors">
            Hardware Architecture
          </Link>
          <Link href="/software" className="text-xs hover:text-black transition-colors">
            Companion Apps &amp; Flow
          </Link>
          <Link
            href="/download"
            className="text-xs text-[#D83A50] font-semibold hover:text-[#EB5268] transition-colors"
          >
            Software Download
          </Link>
          <Link href="/campaign#tiers" className="text-xs hover:text-black transition-colors">
            Choose Your Tier
          </Link>
        </div>

        {/* Early Access & Roadmap Column */}
        <div className="flex flex-col gap-3">
          <h4 className="text-black font-semibold text-sm mb-2">
            Early Access &amp; Roadmap
          </h4>
          <Link href="https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions" className="text-xs text-[#D83A50] hover:text-[#EB5268] font-semibold transition-colors">
            Back Nexus Ring on Kickstarter →
          </Link>
          <Link href="https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions" className="text-xs hover:text-black transition-colors">
            Back on Kickstarter
          </Link>
          <Link href="/campaign" className="text-xs hover:text-black transition-colors">
            Development Roadmap
          </Link>
          <Link href="/campaign#tiers" className="text-xs hover:text-black transition-colors">
            Hardware Editions
          </Link>
          <Link href="/press" className="text-xs hover:text-black transition-colors">
            Press Kit &amp; Media Assets
          </Link>
          <Link href="/research" className="text-xs hover:text-black transition-colors">
            Design Research
          </Link>
          <a
            href="https://github.com/naqashafzal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-black transition-colors"
          >
            GitHub Repository
          </a>
        </div>

        {/* Mission & Ideas Column */}
        <div className="flex flex-col gap-3">
          <h4 className="text-black font-semibold text-sm mb-2">
            Mission &amp; Ideas
          </h4>
          <Link href="/digital-distraction" className="text-xs hover:text-black transition-colors">
            Digital Distraction
          </Link>
          <Link href="/focus" className="text-xs hover:text-black transition-colors">
            Focus Resource Hub
          </Link>
          <Link href="/journal" className="text-xs hover:text-black transition-colors">
            The Focus Journal
          </Link>
          <Link href="/about" className="text-xs hover:text-black transition-colors">
            Creator &amp; Vision
          </Link>
          <Link href="/compare" className="text-xs hover:text-black transition-colors">
            Approach Comparison
          </Link>
        </div>

        {/* Production Status Notice */}
        <div className="flex flex-col gap-3">
          <h4 className="text-black font-semibold text-sm mb-2">
            First Production Run
          </h4>
          <p className="text-xs leading-relaxed text-black/70">
            Hardware and companion apps are built and tested. Back on Kickstarter for launch access. Founder $109 for the next 100, then $199. Maker $79.
          </p>
          <Link
            href="https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions"
            className="text-xs text-[#D83A50] font-sans hover:underline"
          >
            Back on Kickstarter →
          </Link>
        </div>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center border-t border-black/10 pt-8 gap-4 relative z-10 pointer-events-auto">
        <p className="text-black/60 text-xs">
          © {new Date().getFullYear()} Nexus Ring · Created by Naqash Afzal Zakria
        </p>
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#35C98A] " />
          <span className="text-xs font-medium text-black/60">
            Live now on Kickstarter
          </span>
        </div>
      </div>
    <p aria-hidden className="w-full overflow-hidden whitespace-nowrap px-2 pt-10 text-center text-6xl font-semibold leading-none tracking-tight sm:text-8xl lg:text-9xl">Less scroll. More life.</p></footer>
  );
}
