"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Exploded view: as the visitor scrolls, the dock breaks apart into its
 * labeled components, then the section releases. Scroll-driven, sticky,
 * and static (fully exploded) for reduced-motion visitors.
 */
const PARTS = [
  {
    src: "/images/campaign/07-standalone-totem-macro.svg",
    label: "Magnetic totem",
    detail: "The piece you move. One dock, one mode.",
    x: -1, y: -0.55,
  },
  {
    src: "/images/proof/pcb-cad.webp",
    label: "Custom PCB",
    detail: "Sensing, light and USB-C — designed for this dock.",
    x: 1, y: -0.55,
  },
  {
    src: "/images/campaign/07-standalone-totem-macro.svg",
    label: "Mode light ring",
    detail: "Crimson, violet, cyan, amber — your state at a glance.",
    x: -1, y: 0.62,
  },
  {
    src: "/images/campaign/06-without-totem-day.svg",
    label: "Four mode wells",
    detail: "Deep Work, Creative, Meeting, Break. Centre to park.",
    x: 1, y: 0.62,
  },
];

export default function ExplodedView() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress(p);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Ease: parts separate in the first 70% of the scroll, then hold.
  const t = Math.min(1, progress / 0.7);
  const eased = 1 - Math.pow(1 - t, 3);

  return (
    <section ref={sectionRef} aria-label="Inside Nexus Ring" className="relative" style={{ height: "230vh" }}>
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <p className="mb-2 text-xs font-semibold font-semibold tracking-normal text-[#A5AFBD]">Inside the switch</p>
        <h2 className="mb-8 text-center text-3xl font-semibold tracking-tight sm:text-4xl">Built like hardware,<br />because it is.</h2>
        <div className="relative h-[46vh] w-full max-w-3xl sm:h-[52vh]">
          <div
            className="absolute left-1/2 top-1/2 w-[46%] max-w-[340px]"
            style={{ transform: `translate(-50%,-50%) scale(${1 - eased * 0.18})` }}
          >
            <Image
              src="/images/campaign/02-deep-work-night.svg"
              alt="Nexus Ring dock, exact CAD view"
              width={680}
              height={680}
              className="h-auto w-full rounded-[4px] border border-[#303A48]"
            />
            <p className="mt-3 text-center text-sm font-semibold">CNC aluminium dock · 110 mm</p>
          </div>
          {PARTS.map((part) => (
            <figure
              key={part.label}
              className="absolute left-1/2 top-1/2 w-[30%] max-w-[210px]"
              style={{
                transform: `translate(calc(-50% + ${part.x * eased * 34}vw), calc(-50% + ${part.y * eased * 30}vh)) scale(${0.7 + eased * 0.3})`,
                opacity: eased,
              }}
            >
              <Image
                src={part.src}
                alt={part.label}
                width={420}
                height={420}
                className="h-auto w-full rounded-[4px] border border-[#303A48] bg-[#11151C] object-cover"
              />
              <figcaption className="mt-2 text-center">
                <span className="block text-sm font-semibold">{part.label}</span>
                <span className="mt-0.5 hidden text-xs leading-snug text-[#A5AFBD] sm:block">{part.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-sm text-[#A5AFBD]" style={{ opacity: 1 - eased }}>Keep scrolling — it comes apart.</p>
      </div>
    </section>
  );
}
