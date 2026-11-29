export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" className={className} aria-hidden>
      <path
        d="M4 19 24 4l20 15M10 15v21h28V15M33 8V4h4v7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path d="M19 36V25h10v11M15 21h4v3h-4zM29 21h4v3h-4z" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <LogoMark className={`h-7 w-8 sm:h-8 sm:w-9 ${light ? "text-cream" : "text-maroon"}`} />
      <span className="leading-none">
        <span className="font-display block text-[1.12rem] font-medium tracking-[0.04em] sm:text-[1.32rem]">
          AJANTA REALTY
        </span>
        <span
          className={`mt-1 block text-[0.56rem] font-semibold tracking-[0.34em] ${
            light ? "text-cream/70" : "text-muted"
          }`}
        >
          BUY · SELL · RENT · INVEST
        </span>
      </span>
    </span>
  );
}
