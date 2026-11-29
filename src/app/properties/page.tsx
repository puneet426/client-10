import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingBrowser } from "@/components/ListingBrowser";
import { SITE, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Properties for Sale & Rent in Vadodara",
  description:
    "Browse flats, bungalows, offices, showrooms, plots and pre-leased property for sale and rent in Alkapuri, Akota, Vasna-Bhayli, Race Course, Gotri and Harni.",
  alternates: { canonical: "/properties" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ajanta Realty",
    url: "/properties",
    title: "Properties for sale and rent in Vadodara | Ajanta Realty",
    description: "Flats, bungalows, offices, showrooms, plots and pre-leased property across Vadodara.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Properties for sale and rent in Vadodara | Ajanta Realty",
    description: "Flats, bungalows, offices, showrooms, plots and pre-leased property across Vadodara.",
  },
};

export default function PropertiesPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-28 pt-36 sm:px-8 lg:px-12">
      <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow text-maroon">All properties</p>
          <h1 className="font-display mt-4 text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.98]">
            Homes, offices &amp; shops <em className="text-maroon">across Vadodara</em>
          </h1>
        </div>
        <p className="text-[1.02rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
          Can&apos;t see the right one? Call {SITE.contactPerson} on{" "}
          <a href={SITE.phoneHref} className="num draw text-ink">{SITE.phoneDisplay}</a> or{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="draw text-ink">send a WhatsApp</a>. We
          hear about new properties before they go online.
        </p>
      </div>
      <Suspense fallback={<div className="h-96" />}>
        <ListingBrowser />
      </Suspense>
    </div>
  );
}
