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
