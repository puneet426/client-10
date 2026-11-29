"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/data/site";

export function WhatsAppGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M16.04 3C9.08 3 3.42 8.63 3.42 15.57c0 2.22.58 4.38 1.69 6.29L3.3 28.5l6.83-1.78a12.65 12.65 0 0 0 5.9 1.5h.01c6.96 0 12.62-5.64 12.62-12.58C28.66 8.63 23 3 16.04 3Zm0 23.03h-.01a10.5 10.5 0 0 1-5.35-1.46l-.38-.23-4.05 1.06 1.08-3.94-.25-.4a10.4 10.4 0 0 1-1.6-5.5c0-5.77 4.71-10.46 10.5-10.46 2.8 0 5.44 1.09 7.42 3.07a10.38 10.38 0 0 1 3.07 7.4c0 5.77-4.71 10.46-10.43 10.46Zm5.75-7.83c-.31-.16-1.86-.92-2.15-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.2-.37.23-.68.08-.31-.16-1.33-.49-2.53-1.56a9.5 9.5 0 0 1-1.75-2.17c-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.1-.2.05-.39-.03-.55-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.62 0 1.54 1.13 3.04 1.29 3.25.16.2 2.22 3.38 5.37 4.74.75.32 1.34.52 1.8.66.75.24 1.44.2 1.98.12.6-.09 1.86-.76 2.12-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.36Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const onProperty = usePathname().startsWith("/properties/");
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ajanta Realty on WhatsApp"
      className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-50 sm:bottom-7 sm:right-7 ${onProperty ? "max-lg:hidden" : ""}`}
    >
      <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-[0.78rem] font-medium text-paper opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Chat on WhatsApp
      </span>
      <span className="wa-ring absolute inset-0 rounded-full bg-wa" />
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-wa text-white shadow-[0_8px_24px_-6px_rgba(37,211,102,0.65)] transition-transform duration-300 group-hover:scale-110 sm:h-[52px] sm:w-[52px]">
        <WhatsAppGlyph className="h-6 w-6 sm:h-[27px] sm:w-[27px]" />
      </span>
    </a>
  );
}
