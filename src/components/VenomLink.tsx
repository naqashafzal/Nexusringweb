"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Venom button: when the cursor comes near, a crimson tendril reaches out
 * of the button and grabs toward it — the trap, trying to pull you in.
 * Desktop-only flourish; on touch devices it is a normal tracked link.
 */
export default function VenomLink({
  href,
  event,
  source,
  className,
  children,
}: {
  href: string;
  event?: string;
  source?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [tendril, setTendril] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const reach = Math.max(r.width, r.height) / 2 + 130;
        if (dist > reach || dist === 0) {
          setTendril(null);
          return;
        }
        // Anchor on the button edge facing the cursor; tip stops short of it.
        const ux = dx / dist;
        const uy = dy / dist;
        const edge = Math.min(r.width / 2 / Math.max(Math.abs(ux), 0.001), r.height / 2 / Math.max(Math.abs(uy), 0.001));
        const tip = Math.max(edge, dist - 14);
        setTendril({
          x1: r.width / 2 + ux * edge * 0.85,
          y1: r.height / 2 + uy * edge * 0.85,
          x2: r.width / 2 + ux * tip,
          y2: r.height / 2 + uy * tip,
        });
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const midX = tendril ? (tendril.x1 + tendril.x2) / 2 : 0;
  const midY = tendril ? (tendril.y1 + tendril.y2) / 2 - 18 : 0;

  return (
    <span className="relative inline-flex">
      {tendril && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 overflow-visible"
          width="1"
          height="1"
        >
          <path
            d={`M ${tendril.x1} ${tendril.y1} Q ${midX} ${midY} ${tendril.x2} ${tendril.y2}`}
            fill="none"
            stroke="#D83A50"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d={`M ${tendril.x1} ${tendril.y1} Q ${midX} ${midY + 10} ${tendril.x2} ${tendril.y2}`}
            fill="none"
            stroke="#7a1626"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
          <circle cx={tendril.x2} cy={tendril.y2} r="4.5" fill="#D83A50" />
        </svg>
      )}
      <a
        ref={ref}
        href={href}
        className={className}
        style={tendril ? { transform: "scale(1.04)", transition: "transform .18s ease" } : { transition: "transform .18s ease" }}
        onClick={() => event && trackEvent(event, { source })}
      >
        {children}
      </a>
    </span>
  );
}
