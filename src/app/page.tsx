import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { PropertyCard } from "@/components/PropertyCard";
import { Calculator } from "@/components/Calculator";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ACTIVE, LISTINGS, LOCALITIES, countIn } from "@/data/listings";
import { SITE, whatsappLink } from "@/data/site";

const featured = ACTIVE.filter((l) => l.featured);

const CATEGORIES = [
  { type: "Home", label: "Homes", note: "Flats, duplexes, penthouses and bungalows", img: "/images/properties/villa-chikuvadi.jpg" },
  { type: "Office", label: "Offices", note: "Furnished and bare shell, to buy or lease", img: "/images/properties/office-alkapuri-interior.jpg" },
  { type: "Shop & Showroom", label: "Shops & showrooms", note: "Ground floor frontage on busy roads", img: "/images/properties/office-ambedkar-circle.jpg" },
  { type: "Plot", label: "Plots", note: "Residential land to build your own house", img: "/images/properties/bungalow-vasna.jpg" },
];

const IG = [
  "ig-bungalow-vasna",
  "ig-penthouse-alkapuri",
  "ig-preleased-racecourse",
  "ig-showrooms-bhayli",
  "ig-duplex-gotri",
  "ig-plot-akota",
  "ig-office-alkapuri",
  "ig-rera",
];

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-7">
        <p className="eyebrow text-maroon">{eyebrow}</p>
        <h2 className="font-display mt-4 text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.02]">{title}</h2>
      </Reveal>
      {children && (
        <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
          {children}
        </Reveal>
      )}
    </div>
  );
}

export default function Home() {
  const sold = LISTINGS.filter((l) => l.sold);

  return (
    <>
      <Hero />

      {/* locality ticker */}
      <div className="overflow-hidden border-b border-line bg-paper py-4 sm:py-5">
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-12" aria-hidden={k === 1}>
              {["Alkapuri", "Akota", "Vasna-Bhayli", "Race Course", "Gotri", "Harni", "OP Road", "Padra Road", "Jetalpur Road", "Ellora Park"].map(
                (a) => (
                  <span key={a} className="font-display flex items-center gap-12 text-[1.3rem] italic text-ink/70 sm:text-[1.6rem]">
                    {a}
                    <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      {/* featured */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <SectionHead
          eyebrow="On the market now"
          title={
            <>
              This week&apos;s <em className="text-maroon">picks</em>
            </>
          }
        >
          <p className="text-[1.02rem] leading-relaxed text-muted">
            Every listing here has been visited by our team. Prices are what the owner is asking today, and most of
            them have room to talk.
          </p>
        </SectionHead>

        <div className="mt-10 grid gap-x-7 gap-y-12 sm:mt-16 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
          {featured.slice(0, 9).map((l, i) => (
            <Reveal key={l.slug} delay={(i % 3) * 110}>
              <PropertyCard listing={l} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <Link
            href="/properties"
            className="group inline-flex items-center gap-4 rounded-full border border-ink px-8 py-4 text-[0.95rem] font-semibold transition hover:bg-ink hover:text-paper"
          >
            See all {ACTIVE.length} properties
            <svg viewBox="0 0 16 16" className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </Reveal>
      </section>

      {/* categories */}
      <section className="border-y border-line bg-night py-16 text-cream sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="eyebrow text-brass">Browse by type</p>
            <h2 className="font-display mt-4 max-w-3xl text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.02]">
              A family home or a showroom on Race Course, we handle both.
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => {
              const n = ACTIVE.filter((l) => l.type === c.type).length;
              return (
                <Reveal key={c.type} delay={i * 100}>
                  <Link
                    href={`/properties?type=${encodeURIComponent(c.type)}`}
                    className="zoom group relative block aspect-[3/4] overflow-hidden rounded-[16px] sm:rounded-[20px]"
                  >
                    <Image src={c.img} alt={c.label} fill sizes="(min-width:1024px) 24vw, 45vw" className="object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,19,14,.15),rgba(23,19,14,.92)_78%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                      <p className="num text-[0.8rem] text-cream/60">{String(n).padStart(2, "0")} listings</p>
                      <h3 className="font-display mt-1 text-[1.35rem] leading-tight sm:text-[1.9rem]">{c.label}</h3>
                      <p className="mt-2 hidden text-[0.88rem] text-cream/70 sm:block">{c.note}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* about */}
      <section id="about" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="relative mb-6 lg:col-span-6 lg:mb-0">
            <Reveal className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-[22px]">
              <Image src="/images/properties/interior-living-green.jpg" alt="Duplex living room with staircase" fill sizes="45vw" className="object-cover" />
            </Reveal>
            <Reveal delay={200} className="absolute bottom-[-6%] right-0 aspect-square w-[46%] overflow-hidden rounded-[22px] border-[10px] border-paper">
              <Image src="/images/properties/interior-wardrobe.jpg" alt="Wardrobe with backlit shelves" fill sizes="25vw" className="object-cover" />
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
            <Reveal>
              <p className="eyebrow text-maroon">About Ajanta Realty</p>
              <h2 className="font-display mt-4 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05]">
                A Vadodara firm that picks up the phone.
              </h2>
              <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
                Ajanta Realty is run by {SITE.contactPerson}. We buy, sell, rent and lease property across the city,
                and we also handle the legal paperwork and government liaisoning that usually slows a deal down.
              </p>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
                You deal with one person from the first visit to the registry. If a property has a problem, we tell
                you before you drive out to see it.
              </p>
            </Reveal>

            <div className="mt-10 border-t border-line">
              {[
                ["01", "Tell us what you need", "Budget, area, how many rooms, by when. A two-minute call is enough."],
                ["02", "We shortlist and visit first", "You get photos, prices and our honest opinion on WhatsApp before any site visit."],
                ["03", "Paperwork, sorted", "Title checks, agreements, loan help and registry. We stay till you have the keys."],
              ].map(([n, t, d], i) => (
                <Reveal key={n} delay={i * 90} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6">
                  <span className="font-display num text-[1.1rem] text-maroon">{n}</span>
                  <div>
                    <h3 className="text-[1.08rem] font-semibold">{t}</h3>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {sold.length > 0 && (
              <Reveal className="mt-8 flex items-center gap-4 rounded-2xl bg-paper-2 px-5 py-4">
                <span className="rounded-full bg-ink px-3 py-1 text-[0.7rem] font-bold tracking-wider text-paper">SOLD</span>
                <p className="text-[0.92rem]">
                  {sold[0].title} · <span className="num">{sold[0].price}</span>
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* localities */}
      <section id="localities" className="scroll-mt-24 border-t border-line bg-paper-2/60 py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <SectionHead eyebrow="Where we work" title="Six parts of the city we know street by street">
            <p className="text-[1.02rem] leading-relaxed text-muted">
              We can tell you which society is better maintained or which road jams at school time, things a
              listing portal won&apos;t mention.
            </p>
          </SectionHead>

          <div className="mt-10 border-t border-ink/60 sm:mt-14">
            {LOCALITIES.map((loc, i) => (
              <Reveal key={loc.name} delay={i * 60}>
                <Link
                  href={`/properties?locality=${encodeURIComponent(loc.name)}`}
                  className="group grid items-baseline gap-2 border-b border-line py-6 sm:py-7 transition-colors hover:bg-paper sm:grid-cols-12 sm:px-4"
                >
                  <span className="num text-[0.85rem] text-muted sm:col-span-1">0{i + 1}</span>
                  <span className="font-display text-[2.2rem] leading-none transition group-hover:translate-x-2 group-hover:text-maroon sm:col-span-4 sm:text-[2.8rem]">
                    {loc.name}
                  </span>
                  <span className="text-[0.98rem] text-muted sm:col-span-5">{loc.blurb}</span>
                  <span className="num flex items-center gap-2 text-[0.9rem] font-semibold sm:col-span-2 sm:justify-end">
                    {countIn(loc.name)} {countIn(loc.name) === 1 ? "listing" : "listings"}
                    <svg viewBox="0 0 16 16" className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* invest */}
      <section id="invest" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <SectionHead
          eyebrow="Plan the numbers"
          title={
            <>
              Know your EMI <em className="text-maroon">before</em> you fall for the house
            </>
          }
        >
          <p className="text-[1.02rem] leading-relaxed text-muted">
            Buying to live in? Check the monthly instalment. Buying a shop or office with a tenant? See what it pays
            you back each year.
          </p>
        </SectionHead>
        <Reveal className="mt-10 sm:mt-14">
          <Calculator />
        </Reveal>
      </section>

      {/* instagram */}
      <section className="overflow-hidden border-t border-line py-16 sm:py-24">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12">
          <Reveal>
            <p className="eyebrow text-maroon">New listings go up here first</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.2rem)] leading-tight">
              Follow <em>{SITE.instagramHandle}</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="draw text-[0.95rem] font-semibold">
              Open Instagram ↗
            </a>
          </Reveal>
        </div>
        <div className="no-scrollbar mt-8 flex snap-x gap-3 sm:mt-12 sm:gap-4 overflow-x-auto px-5 sm:px-8 lg:px-12">
          {IG.map((p) => (
            <a
              key={p}
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="zoom relative aspect-[3/4] w-[62vw] shrink-0 snap-start overflow-hidden rounded-[16px] sm:w-[30vw] lg:w-[19vw]"
            >
              <Image src={`/images/instagram/${p}.jpg`} alt="Ajanta Realty Instagram post" fill sizes="(min-width:1024px) 19vw, 60vw" className="object-cover" />
            </a>
          ))}
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="scroll-mt-20 bg-maroon-deep text-cream">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-32">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-brass">Book a site visit</p>
            <h2 className="font-display mt-4 text-[clamp(2.4rem,4.8vw,4.4rem)] leading-[1]">
              Tell us what you&apos;re looking for.
            </h2>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-cream/70">
              Send the form and it lands straight in our WhatsApp. Prefer to talk? Call {SITE.contactPerson} directly.
            </p>
            <div className="mt-10 space-y-5">
              <a href={SITE.phoneHref} className="font-display num block text-[2.2rem] leading-none hover:text-brass">
                {SITE.phoneDisplay}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="draw inline-block text-cream/80">
                Or message us on WhatsApp ↗
              </a>
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
            <EnquiryForm dark />
          </Reveal>
        </div>
      </section>
    </>
  );
}
