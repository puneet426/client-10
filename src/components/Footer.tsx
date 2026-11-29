import Link from "next/link";
import { SITE, whatsappLink } from "@/data/site";
import { LOCALITIES } from "@/data/listings";
import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-night text-cream">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-20 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-b border-cream/15 pb-16 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <LogoMark className="h-10 w-12 text-brass" />
            <p className="font-display mt-6 max-w-md text-[1.6rem] leading-[1.15] sm:text-[1.9rem]">
              Homes, offices and shops across Vadodara. We visit every one before we show it to you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-coal transition hover:bg-white"
              >
                WhatsApp us
              </a>
              <a
                href={SITE.phoneHref}
                className="num rounded-full border border-cream/30 px-5 py-2.5 text-sm font-semibold transition hover:border-cream"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-cream/50">Explore</p>
            <ul className="mt-5 space-y-3 text-[0.95rem] text-cream/85">
              <li><Link className="draw" href="/properties">All properties</Link></li>
              <li><Link className="draw" href="/properties?deal=Sale">Buy</Link></li>
              <li><Link className="draw" href="/properties?deal=Rent">Rent</Link></li>
              <li><Link className="draw" href="/properties?deal=Pre-leased">Pre-leased</Link></li>
              <li><Link className="draw" href="/#invest">Return calculator</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-cream/50">Localities</p>
            <ul className="mt-5 space-y-3 text-[0.95rem] text-cream/85">
              {LOCALITIES.map((l) => (
                <li key={l.name}>
                  <Link className="draw" href={`/properties?locality=${encodeURIComponent(l.name)}`}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="eyebrow text-cream/50">Office</p>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-cream/85">
              {SITE.city}
              <br />
              Visits by appointment, all days
            </p>
            <p className="mt-5 text-[0.95rem] text-cream/85">
              {SITE.contactPerson}
              <br />
              <a href={SITE.phoneHref} className="num draw">{SITE.phoneDisplay}</a>
            </p>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="draw mt-5 inline-block text-[0.95rem] text-brass"
            >
              Instagram {SITE.instagramHandle}
            </a>
          </div>
        </div>

        <p
          aria-hidden
          className="font-display pointer-events-none select-none whitespace-nowrap pt-8 text-center text-[15.5vw] leading-[0.8] text-cream/[0.07] lg:text-[13.5rem]"
        >
          Ajanta Realty
        </p>

        <div className="flex flex-col gap-2 border-t border-cream/15 py-6 pb-24 text-[0.8rem] text-cream/50 sm:flex-row sm:pb-6 sm:justify-between">
          <span>© {new Date().getFullYear()} Ajanta Realty, Vadodara</span>
          <span>Property · Legal · Government liaisoning</span>
        </div>
      </div>
    </footer>
  );
}
