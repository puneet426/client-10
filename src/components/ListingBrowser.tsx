"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { ACTIVE } from "@/data/listings";
import { PropertyCard } from "./PropertyCard";

const DEALS = ["All", "Sale", "Rent", "Pre-leased"];
const DEAL_LABEL: Record<string, string> = { All: "All", Sale: "Buy", Rent: "Rent", "Pre-leased": "Pre-leased" };
const TYPES = ["All", "Home", "Office", "Shop & Showroom", "Plot"];
const LOCS = ["All", ...Array.from(new Set(ACTIVE.map((l) => l.locality)))];
const SORTS = [
  { v: "featured", l: "Our picks first" },
  { v: "low", l: "Price: low to high" },
  { v: "high", l: "Price: high to low" },
];

function Pill({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border px-4 py-2 text-[0.86rem] font-medium transition ${
        on ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink/80 hover:border-ink/50"
      }`}
    >
      {children}
    </button>
  );
}

export function ListingBrowser() {
  const router = useRouter();
  const sp = useSearchParams();
  const deal = sp.get("deal") ?? "All";
  const type = sp.get("type") ?? "All";
  const loc = sp.get("locality") ?? "All";
  const sort = sp.get("sort") ?? "featured";

  const set = (k: string, v: string) => {
    const q = new URLSearchParams(sp.toString());
    if (v === "All" || (k === "sort" && v === "featured")) q.delete(k);
    else q.set(k, v);
    router.replace(`/properties${q.size ? `?${q}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const r = ACTIVE.filter(
      (l) => (deal === "All" || l.deal === deal) && (type === "All" || l.type === type) && (loc === "All" || l.locality === loc)
    );
    if (sort === "featured") return [...r].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || Number(!!b.image) - Number(!!a.image));
    const val = (x: (typeof r)[number]) => x.priceValue ?? (sort === "low" ? Infinity : -Infinity);
    return [...r].sort((a, b) => (sort === "low" ? val(a) - val(b) : val(b) - val(a)));
  }, [deal, type, loc, sort]);

  return (
    <>
      <div className="sticky top-[68px] z-20 -mx-5 border-y border-line bg-paper px-5 py-3 sm:top-[76px] sm:-mx-8 sm:py-4 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {DEALS.map((d) => (
              <Pill key={d} on={deal === d} onClick={() => set("deal", d)}>
                {DEAL_LABEL[d]}
              </Pill>
            ))}
            <span className="mx-2 w-px shrink-0 bg-line" />
            {TYPES.map((t) => (
              <Pill key={t} on={type === t} onClick={() => set("type", t)}>
                {t === "All" ? "Any type" : t}
              </Pill>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
            <select
              value={loc}
              onChange={(e) => set("locality", e.target.value)}
              className="min-w-0 rounded-full border border-line bg-paper px-4 py-2 text-base font-medium outline-none sm:text-[0.86rem]"
              aria-label="Locality"
            >
              {LOCS.map((l) => (
                <option key={l} value={l}>
                  {l === "All" ? "All localities" : l}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => set("sort", e.target.value)}
              className="min-w-0 rounded-full border border-line bg-paper px-4 py-2 text-base font-medium outline-none sm:text-[0.86rem]"
              aria-label="Sort"
            >
              {SORTS.map((s) => (
                <option key={s.v} value={s.v}>
                  {s.l}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <p className="num mt-6 text-[0.92rem] text-muted sm:mt-8">
        {list.length} {list.length === 1 ? "property" : "properties"}
        {loc !== "All" && <> in {loc}</>}
      </p>

      {list.length ? (
        <div className="mt-6 grid gap-x-7 gap-y-12 sm:mt-8 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
          {list.map((l, i) => (
            <PropertyCard key={l.slug} listing={l} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[24px] border border-dashed border-line px-6 py-20 text-center">
          <p className="font-display text-[2rem]">Nothing listed here right now.</p>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Many properties never make it online. Tell us what you want and we&apos;ll check what&apos;s available off the list.
          </p>
          <button onClick={() => router.replace("/properties")} className="draw mt-6 font-semibold text-maroon">
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
