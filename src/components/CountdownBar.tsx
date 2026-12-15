"use client";

import { useEffect, useState } from "react";

/** Announcement bar counting down to the Jan 1, 2027 Kickstarter prelaunch. */
export default function CountdownBar() {
  const [label, setLabel] = useState("Kickstarter prelaunch · January 1, 2027");
  useEffect(() => {
    const target = new Date("2027-01-01T00:00:00+05:00").getTime();
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLabel("Kickstarter prelaunch is live");
        return;
      }
      const days = Math.floor(ms / 86_400_000);
      const hours = Math.floor((ms % 86_400_000) / 3_600_000);
      setLabel(`Kickstarter prelaunch in ${days}d ${hours}h · January 1, 2027`);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="border-b border-[#303A48] bg-[#b4233d] px-4 py-2 text-center text-xs font-semibold uppercase tracking-[.14em] text-white sm:text-sm">
      {label} <span aria-hidden="true">·</span> Only 10 VIP Founder units at $89
    </div>
  );
}
