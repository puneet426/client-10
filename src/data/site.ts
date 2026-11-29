export const SITE = {
  name: "Ajanta Realty",
  tagline: "Buy · Sell · Rent · Invest",
  city: "Vadodara, Gujarat",
  contactPerson: "Parth Makwana",
  phoneDisplay: "+91 63545 00712",
  phoneHref: "tel:+916354500712",
  whatsappNumber: "916354500712",
  instagram: "https://www.instagram.com/ajanta_realty",
  instagramHandle: "@ajanta_realty",
  services: ["Property", "Legal", "Government liaisoning"],
};

export function whatsappLink(message?: string) {
  const text =
    message ??
    "Hi Ajanta Realty, I found you on your website and want to ask about a property in Vadodara.";
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Public URL of the site. On Vercel this is picked up automatically from the
 * production domain. Set NEXT_PUBLIC_SITE_URL once a custom domain is live.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const DEFAULT_DESCRIPTION =
  "Flats, bungalows, offices, showrooms, plots and pre-leased property in Alkapuri, Akota, Vasna-Bhayli, Race Course, Gotri and Harni. Visited before we show them. Call Ajanta Realty on +91 63545 00712.";
