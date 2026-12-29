"use client";

import { useEffect, useState } from "react";

/** Announcement bar: campaign is live on Kickstarter. */
export default function CountdownBar() {
  const [label, setLabel] = useState("Live now on Kickstarter");
  useEffect(() => {
    const target = new Date("2027-01-01T00:00:00+05:00").getTime();
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLabel("Live now on Kickstarter");
        return;
      }
      const days = Math.floor(ms / 86_400_000);
      const hours = Math.floor((ms % 86_400_000) / 3_600_000);
      setLabel("Live now on Kickstarter");
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="border-b border-[#303A48] bg-[#b4233d] px-4 py-2 text-center text-xs font-semibold uppercase tracking-[.14em] text-white sm:text-sm">
      {label} <span aria-hidden="true">·</span> Early Bird Founder $89 · only 10
    </div>
  );
}
