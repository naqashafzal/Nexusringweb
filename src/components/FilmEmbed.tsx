"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Click-to-load facade for the Nexus Ring film (YouTube URiF09A1WXI).
 * Nothing loads from YouTube until the visitor presses play.
 */
export default function FilmEmbed() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-[#303A48] bg-[#11151C]">
      {playing ? (
        <iframe
          src="https://www.youtube-nocookie.com/embed/URiF09A1WXI?rel=0&modestbranding=1&autoplay=1"
          title="Nexus Ring — Big Tech built a trap for your attention. We built the exit switch."
          loading="lazy"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play the Nexus Ring film on YouTube"
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src="/images/kickstarter/ks-hero-poster.png"
            alt="Nexus Ring — Big Tech built a trap for your attention. We built the exit switch."
            fill
            className="object-cover opacity-50"
          />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#D83A50] shadow-[0_0_45px_rgba(255,64,90,0.5)] transition-transform group-hover:scale-105">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="white" aria-hidden="true" className="translate-x-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="text-sm font-semibold uppercase tracking-[.16em] text-white">Watch the film</span>
          </span>
        </button>
      )}
    </div>
  );
}
