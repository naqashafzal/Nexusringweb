"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Anchor that fires a funnel analytics event on click before navigating.
 * Used to keep reserve_cta_click / vip_cta_click signals alive on
 * server-rendered pages.
 */
export default function TrackedLink({
  href,
  event,
  source,
  className,
  children,
}: {
  href: string;
  event: string;
  source: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackEvent(event, { source })}
    >
      {children}
    </a>
  );
}
