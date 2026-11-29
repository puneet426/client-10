"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The poster paints first (it is the LCP image and is preloaded with high priority).
 * The video is only attached after the page has loaded, picks a portrait file on
 * phones, and is skipped entirely for Data Saver or reduced-motion visitors.
 */
export function HeroMedia() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
    if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? "")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = () => {
      v.src = window.matchMedia("(max-width: 767px)").matches ? "/media/hero-mobile.mp4" : "/media/hero.mp4";
      v.play().catch(() => {});
    };
    if (document.readyState === "complete") {
      const id = window.setTimeout(start, 200);
      return () => window.clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <>
      <picture>
        <source media="(max-width: 767px)" srcSet="/media/hero-poster-mobile.webp" type="image/webp" />
        <source srcSet="/media/hero-poster.webp" type="image/webp" />
        <img
          src="/media/hero-poster.jpg"
          alt="Living room with tall windows and indoor plants"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        onPlaying={() => setPlaying(true)}
      />
    </>
  );
}
