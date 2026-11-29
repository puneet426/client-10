"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { SITE } from "@/data/site";

const LINKS = [
  { href: "/properties", label: "Properties" },
  { href: "/#localities", label: "Localities" },
  { href: "/#invest", label: "Invest" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = path === "/" && !scrolled && !open;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          overHero
            ? "bg-transparent text-paper"
            : "border-b border-line/80 bg-paper/90 text-ink backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="Ajanta Realty home" onClick={() => setOpen(false)}>
            <Logo light={overHero} />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="draw pb-0.5 text-[0.92rem] font-medium">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={SITE.phoneHref}
              className={`num hidden text-[0.9rem] font-medium xl:block ${overHero ? "text-paper/85" : "text-muted"}`}
            >
              {SITE.phoneDisplay}
            </a>
            <Link
              href="/#contact"
              className={`hidden rounded-full px-5 py-2.5 text-[0.86rem] font-semibold transition-colors sm:inline-block ${
                overHero
                  ? "bg-paper text-ink hover:bg-white"
                  : "bg-maroon text-paper hover:bg-maroon-deep"
              }`}
            >
              Book a site visit
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
            >
              <span className={`h-px w-6 bg-current transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-6 bg-current transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 flex flex-col bg-paper px-6 pb-10 pt-28 transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="flex flex-col">
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display flex items-baseline justify-between border-b border-line py-4 text-[2.2rem]"
            >
              {l.label}
              <span className="num font-sans text-xs text-muted">0{i + 1}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-3">
          <p className="eyebrow text-muted">Talk to {SITE.contactPerson}</p>
          <a href={SITE.phoneHref} className="font-display num block text-3xl text-maroon">
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
