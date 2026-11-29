import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/data/listings";

const FALLBACK_BG: Record<string, string> = {
  "Shop & Showroom": "bg-ink",
  Office: "bg-maroon-deep",
  Plot: "bg-[#3a3227]",
  Home: "bg-[#2c2a24]",
};

export function PropertyVisual({
  listing,
  sizes,
  priority,
  className = "",
}: {
  listing: Listing;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (listing.image) {
    return (
      <Image
        src={listing.image}
        alt={`${listing.title}, ${listing.address}`}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  const lead = listing.specs[0];
  return (
    <div className={`absolute inset-0 flex flex-col justify-between p-7 text-paper ${FALLBACK_BG[listing.type]}`}>
      <svg className="absolute inset-0 h-full w-full opacity-[0.09]" aria-hidden>
        <defs>
          <pattern id={`g-${listing.slug}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0v28" fill="none" stroke="currentColor" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#g-${listing.slug})`} />
      </svg>
      <span className="eyebrow relative text-brass">{listing.type}</span>
      <div className="relative">
        <p className="font-display num text-[2.6rem] leading-none sm:text-[3rem]">{lead.value.split(" · ")[0]}</p>
        <p className="mt-2 text-sm text-paper/60">{lead.label}</p>
      </div>
      <span className="relative text-[0.8rem] text-paper/50">Photos on request</span>
    </div>
  );
}

export function PropertyCard({ listing, priority }: { listing: Listing; priority?: boolean }) {
  return (
    <Link href={`/properties/${listing.slug}`} className="group block">
      <div className="zoom relative aspect-[4/5] overflow-hidden bg-paper-2">
        <PropertyVisual listing={listing} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" priority={priority} />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-paper/95 px-3 py-1 text-[0.72rem] font-semibold text-ink">
            {listing.deal === "Sale" ? "For sale" : listing.deal === "Rent" ? "For rent" : "Pre-leased"}
          </span>
          {listing.tag && (
            <span className="rounded-full bg-maroon px-3 py-1 text-[0.72rem] font-semibold text-paper">
              {listing.tag}
            </span>
          )}
        </div>
        <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 12 12 4M5 4h7v7" />
          </svg>
        </span>
      </div>
      <div className="pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[0.82rem] text-muted">{listing.address}</p>
          <p className="eyebrow shrink-0 text-[0.62rem] text-muted">{listing.type}</p>
        </div>
        <h3 className="font-display mt-1.5 text-[1.5rem] leading-[1.15] transition-colors group-hover:text-maroon">
          {listing.title}
        </h3>
        <div className="mt-3 flex items-baseline gap-2 border-t border-line pt-3">
          <span className="font-display num text-[1.3rem] text-maroon">{listing.price}</span>
          {listing.priceNote && <span className="text-[0.8rem] text-muted">{listing.priceNote}</span>}
        </div>
      </div>
    </Link>
  );
}
