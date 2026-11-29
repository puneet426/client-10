import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ACTIVE, LISTINGS, getListing } from "@/data/listings";
import { PropertyCard, PropertyVisual } from "@/components/PropertyCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppGlyph } from "@/components/WhatsAppFloat";
import { SITE, SITE_URL, whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return LISTINGS.filter((l) => !l.sold).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = getListing((await params).slug);
  if (!l) return {};
  const deal = l.deal === "Sale" ? "for sale" : l.deal === "Rent" ? "for rent" : "pre-leased";
  const price = l.priceValue === null ? "Price on request" : `${l.price}${l.priceNote ? ` ${l.priceNote}` : ""}`;
  const hasDeal = /for (sale|rent)|tenant|pre-leased/i.test(l.title);
  const where = l.title.toLowerCase().includes(l.locality.toLowerCase().split("-")[0]) ? "Vadodara" : `${l.locality}, Vadodara`;
  const title = `${l.title}${hasDeal ? "" : ` ${deal}`}, ${where}`;
  const description = `${price}. ${l.specs
    .slice(0, 2)
    .map((s) => `${s.label}: ${s.value}`)
    .join(", ")}. ${l.summary}`;
  const url = `/properties/${l.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Ajanta Realty",
      url,
      title: `${l.title} | ${price}`,
      description: `${l.address}, Vadodara. ${l.summary}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${l.title} | ${price}`,
      description: `${l.address}, Vadodara. ${l.summary}`,
    },
  };
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const l = getListing((await params).slug);
  if (!l || l.sold) notFound();

  const dealLabel = l.deal === "Sale" ? "For sale" : l.deal === "Rent" ? "For rent" : "Pre-leased investment";
  const waMsg = `Hi Ajanta Realty, I'm interested in "${l.title}" at ${l.address} (${l.price}). Is it still available?`;
  const similar = ACTIVE.filter((x) => x.slug !== l.slug && (x.type === l.type || x.locality === l.locality))
    .sort((a, b) => Number(b.locality === l.locality) - Number(a.locality === l.locality))
    .slice(0, 3);
  const extra = (l.gallery ?? []).filter((g) => g !== l.image);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      name: l.title,
      description: l.summary,
      url: `${SITE_URL}/properties/${l.slug}`,
      image: l.image || l.poster ? [`${SITE_URL}${l.image ?? l.poster}`] : undefined,
      about: {
        "@type": l.type === "Home" ? "Residence" : "Place",
        name: l.title,
        address: {
          "@type": "PostalAddress",
          streetAddress: l.address,
          addressLocality: "Vadodara",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
      },
      offers: {
        "@type": "Offer",
        businessFunction: l.deal === "Rent" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
        priceCurrency: "INR",
        ...(l.priceValue ? { price: l.priceValue } : {}),
        availability: "https://schema.org/InStock",
        seller: { "@id": `${SITE_URL}/#agent` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Properties", item: `${SITE_URL}/properties` },
        { "@type": "ListItem", position: 3, name: l.title, item: `${SITE_URL}/properties/${l.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 lg:px-12">
        <nav className="flex items-center gap-2 text-[0.85rem] text-muted">
          <Link href="/" className="draw">Home</Link>
          <span>/</span>
          <Link href="/properties" className="draw">Properties</Link>
          <span>/</span>
          <Link href={`/properties?locality=${encodeURIComponent(l.locality)}`} className="draw">{l.locality}</Link>
        </nav>

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-paper-2 lg:col-span-8">
            {!l.image && l.poster ? (
              <div className="absolute inset-0 bg-ink">
                <Image src={l.poster} alt="" fill sizes="66vw" className="scale-110 object-cover opacity-40 blur-2xl" />
                <Image src={l.poster} alt={`Ajanta Realty poster for ${l.title}`} fill sizes="(min-width:1024px) 50vw, 100vw" priority className="object-contain py-6" />
              </div>
            ) : (
              <PropertyVisual listing={l} sizes="(min-width:1024px) 66vw, 100vw" priority />
            )}
            <span className="absolute left-5 top-5 rounded-full bg-paper px-4 py-1.5 text-[0.8rem] font-semibold">{dealLabel}</span>
          </div>
          {extra.length === 0 && (
            <div className="flex flex-col justify-between rounded-[24px] bg-ink p-8 text-paper lg:col-span-4">
              <div>
                <p className="eyebrow text-brass">{dealLabel}</p>
                <p className="font-display num mt-5 text-[3rem] leading-none">{l.price}</p>
                {l.priceNote && <p className="mt-3 text-paper/60">{l.priceNote}</p>}
              </div>
              <dl className="mt-10 space-y-4 border-t border-paper/15 pt-6">
                {l.specs.slice(0, 3).map((s) => (
                  <div key={s.label} className="flex justify-between gap-4 text-[0.92rem]">
                    <dt className="text-paper/55">{s.label}</dt>
                    <dd className="num text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={whatsappLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center justify-center gap-2.5 rounded-full bg-paper px-5 py-3.5 text-[0.92rem] font-semibold text-ink transition hover:bg-white"
              >
                <WhatsAppGlyph className="h-5 w-5 text-[#1fa855]" />
                Ask for photos &amp; video
              </a>
            </div>
          )}
          {extra.length > 0 && (
            <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
              {extra.slice(0, 2).map((g) => (
                <div key={g} className="relative aspect-[4/3] overflow-hidden rounded-[24px] lg:aspect-auto">
                  <Image src={g} alt={`${l.title} interior`} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="eyebrow text-maroon">{l.type} · {l.locality}</p>
          <h1 className="font-display mt-4 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1]">{l.title}</h1>
          <p className="mt-4 text-[1.05rem] text-muted">{l.address}, Vadodara</p>

          <div className="mt-8 flex flex-wrap items-baseline gap-3 border-y border-line py-6">
            <span className="font-display num text-[2.6rem] leading-none text-maroon">{l.price}</span>
            {l.priceNote && <span className="text-muted">{l.priceNote}</span>}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-4">
            {l.specs.map((s) => (
              <div key={s.label} className="bg-paper p-5">
                <dt className="text-[0.8rem] text-muted">{s.label}</dt>
                <dd className="num mt-2 text-[1.05rem] font-semibold leading-snug">{s.value}</dd>
              </div>
            ))}
          </dl>

          <p className="font-display mt-12 text-[1.75rem] leading-[1.3]">{l.summary}</p>

          {l.points.length > 0 && (
            <ul className="mt-10 space-y-4">
              {l.points.map((p) => (
                <li key={p} className="flex gap-4 border-b border-line pb-4 text-[1.02rem]">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-maroon" />
                  {p}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-12 rounded-[20px] bg-paper-2 p-6 text-[0.95rem] leading-relaxed text-muted">
            Photos and details come from the owner and our own site visit. Please confirm the final price, area
            and documents with us before you commit. More photos and a video walkthrough are available on WhatsApp.
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="sticky top-28 rounded-[24px] border border-line bg-paper p-7 shadow-[0_30px_60px_-40px_rgba(23,19,14,.35)]">
            <p className="eyebrow text-muted">Interested?</p>
            <p className="font-display mt-2 text-[1.7rem] leading-tight">Ask {SITE.contactPerson.split(" ")[0]} about this property</p>
            <div className="mt-6 grid gap-3">
              <a
                href={whatsappLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-full bg-wa px-5 py-3.5 text-[0.95rem] font-semibold text-white transition hover:brightness-95"
              >
                <WhatsAppGlyph className="h-5 w-5" />
                WhatsApp about this
              </a>
              <a
                href={SITE.phoneHref}
                className="num flex items-center justify-center rounded-full border border-ink px-5 py-3.5 text-[0.95rem] font-semibold transition hover:bg-ink hover:text-paper"
              >
                Call {SITE.phoneDisplay}
              </a>
            </div>
            <div className="mt-8 border-t border-line pt-7">
              <EnquiryForm property={`${l.title}, ${l.address}`} />
            </div>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="border-t border-line bg-paper-2/50 py-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight">You might also like</h2>
              <Link href="/properties" className="draw shrink-0 font-semibold">View all</Link>
            </div>
            <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => (
                <PropertyCard key={s.slug} listing={s} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
