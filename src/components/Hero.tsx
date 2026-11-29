"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ACTIVE } from "@/data/listings";

const DEALS = [
  { v: "Sale", l: "Buy" },
  { v: "Rent", l: "Rent" },
  { v: "Pre-leased", l: "Invest" },
];
const TYPES = ["Any type", "Home", "Office", "Shop & Showroom", "Plot"];
const AREAS = ["All Vadodara", "Alkapuri", "Akota", "Vasna-Bhayli", "Race Course", "Gotri", "Harni", "OP Road", "Padra Road"];

export function Hero() {
  const router = useRouter();
  const [deal, setDeal] = useState("Sale");
  const [type, setType] = useState(TYPES[0]);
  const [area, setArea] = useState(AREAS[0]);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams({ deal });
    if (type !== TYPES[0]) q.set("type", type);
    if (area !== AREAS[0]) q.set("locality", area);
    router.push(`/properties?${q.toString()}`);
  };

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/media/hero.mp4"
        poster="/media/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,19,14,.6)_0%,rgba(23,19,14,.3)_35%,rgba(23,19,14,.45)_60%,rgba(23,19,14,.9)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,19,14,.55)_0%,rgba(23,19,14,0)_60%)]" />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-14">
        <p className="eyebrow hero-in text-paper/80" style={{ "--d": "150ms" } as React.CSSProperties}>
          Vadodara · Property, legal & liaisoning
        </p>
        <h1
          className="font-display hero-in mt-5 text-[clamp(2.7rem,7vw,7.2rem)] leading-[0.95] [text-shadow:0_2px_30px_rgba(0,0,0,.25)]"
          style={{ "--d": "300ms" } as React.CSSProperties}
        >
          The right address <br className="hidden sm:block" />
          in Vadodara, <br className="hidden sm:block" />
          <em className="text-[#d9b97f]">found for you.</em>
        </h1>

        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <p
            className="hero-in max-w-md text-[1.05rem] leading-relaxed text-paper/80 lg:col-span-4"
            style={{ "--d": "500ms" } as React.CSSProperties}
          >
            Flats, bungalows, offices and showrooms from Alkapuri to Bhayli. We walk through every
            property ourselves, so you only visit the ones worth your Sunday.
          </p>

          <form
            onSubmit={go}
            className="hero-in rounded-[22px] bg-paper p-2 text-ink shadow-2xl lg:col-span-8"
            style={{ "--d": "650ms" } as React.CSSProperties}
          >
            <div className="flex gap-1 px-2 pt-1">
              {DEALS.map((d) => (
                <button
                  type="button"
                  key={d.v}
                  onClick={() => setDeal(d.v)}
                  className={`rounded-full px-4 py-1.5 text-[0.85rem] font-semibold transition ${
                    deal === d.v ? "bg-ink text-paper" : "text-muted hover:text-ink"
                  }`}
                >
                  {d.l}
                </button>
              ))}
            </div>
            <div className="mt-2 grid gap-1 sm:grid-cols-[1fr_1fr_auto]">
              <label className="rounded-2xl px-4 py-3 transition hover:bg-paper-2">
                <span className="eyebrow block text-[0.6rem] text-muted">Locality</span>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="mt-1 w-full cursor-pointer appearance-none bg-transparent text-[1rem] font-medium outline-none"
                >
                  {AREAS.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <label className="rounded-2xl px-4 py-3 transition hover:bg-paper-2 sm:border-l sm:border-line">
                <span className="eyebrow block text-[0.6rem] text-muted">Property type</span>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="mt-1 w-full cursor-pointer appearance-none bg-transparent text-[1rem] font-medium outline-none"
                >
                  {TYPES.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-2xl bg-maroon px-7 py-4 text-[0.95rem] font-semibold text-paper transition hover:bg-maroon-deep"
              >
                Search
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        <div
          className="hero-in mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-paper/20 pt-6 text-[0.88rem] text-paper/75"
          style={{ "--d": "800ms" } as React.CSSProperties}
        >
          <span>
            <b className="font-display num mr-1.5 text-xl text-paper">{ACTIVE.length}</b> live listings
          </span>
          <span>
            <b className="font-display num mr-1.5 text-xl text-paper">8</b> localities covered
          </span>
          <span>
            <b className="font-display num mr-1.5 text-xl text-paper">₹12 L to ₹2.6 Cr</b> on offer
          </span>
        </div>
      </div>
    </section>
  );
}
