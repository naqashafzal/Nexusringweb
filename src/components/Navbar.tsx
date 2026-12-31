"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Download, Sun, Moon } from "lucide-react";

const links = [
  { href: "/product", label: "Product" },
  { href: "https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions", label: "Kickstarter" },
  { href: "/campaign", label: "Roadmap" },
  { href: "/hardware", label: "Hardware" },
  { href: "/software", label: "Software" },
  { href: "/download", label: "Download" },
  { href: "/digital-distraction", label: "Our Mission" },
  { href: "/journal", label: "Journal" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"day" | "night">("day");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let saved: "day" | "night" = "day";
      try {
        const stored = localStorage.getItem("nexus-theme");
        if (stored === "day" || stored === "night") saved = stored;
      } catch {}
      document.documentElement.dataset.theme = saved;
      setTheme(saved);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const next = theme === "night" ? "day" : "night";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("nexus-theme", next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-black/10 bg-[#F3EFE7]  text-black">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 md:px-12 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 text-black font-display font-bold tracking-tight text-base group shrink-0"
        >
          <div className="relative w-6 h-6 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Image
              src="/branding/nexus-emblem.svg"
              alt="Nexus Ring Emblem"
              width={24}
              height={24}
              priority
              className="w-6 h-6 object-contain"
            />
          </div>
          <span className="font-nexus-brand tracking-wider lowercase">nexus ring</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-black"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors py-1 ${link.href === "/download"
                  ? "text-black font-bold hover:text-[#B4233D] flex items-center gap-1.5"
                  : "hover:text-[#B4233D]"
                }`}
            >
              {link.href === "/download" && (
                <Download size={13} className="text-[#D83A50]" />
              )}
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Day / Night Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "night" ? "Day" : "Night"} mode`}
            title={`Switch to ${theme === "night" ? "Day (Light)" : "Night (Dark)"} mode`}
            className="border border-black/15 rounded-full bg-transparent hover:bg-black hover:text-white text-black px-3 py-2 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            {theme === "day" ? (
              <>
                <Sun size={13} className="text-[#F0B35A]" />
                <span className="hidden sm:inline">Day</span>
              </>
            ) : (
              <>
                <Moon size={13} className="text-[#A5AFBD]" />
                <span className="hidden sm:inline">Night</span>
              </>
            )}
          </button>

          {/* Back Nexus Ring on Kickstarter */}
          <Link
            href="https://www.kickstarter.com/projects/naqash/nexus-ring-the-physical-off-switch-for-distractions"
            onClick={() => setOpen(false)}
            className="bg-[#16140F] hover:bg-[#B4233D] rounded-full text-white px-4 sm:px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors duration-150 cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <span>Back on Kickstarter</span>
            <ArrowUpRight size={14} className="hidden sm:inline" />
          </Link>

          <button
            className="lg:hidden text-black p-2 hover:bg-black hover:text-white border border-black/15 rounded-full"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden px-6 pb-6 pt-3 flex flex-col gap-4 text-base font-medium text-black border-t border-black/10 bg-[#F3EFE7]"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="hover:text-[#B4233D] transition-colors py-2 border-b border-black/30 flex items-center justify-between"
            >
              <span>{link.label}</span>
              {link.href === "/download" && (
                <Download size={14} className="text-[#D83A50]" />
              )}
            </Link>
          ))}
        </nav>
      )}

      </header>
    </>
  );
}
