import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { DEFAULT_DESCRIPTION, SITE, SITE_URL } from "@/data/site";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ajanta Realty | Flats, Bungalows, Offices & Shops in Vadodara",
    template: "%s | Ajanta Realty",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "Ajanta Realty",
  keywords: [
    "real estate Vadodara",
    "property in Vadodara",
    "flats for sale in Vadodara",
    "bungalow for sale Vadodara",
    "office for rent Alkapuri",
    "shop for rent Vadodara",
    "pre-leased property Vadodara",
    "Alkapuri property",
    "Akota flats",
    "Vasna Bhayli property",
    "Race Course showroom",
    "real estate agent Vadodara",
    "Ajanta Realty",
  ],
  authors: [{ name: "Ajanta Realty" }],
  creator: "Ajanta Realty",
  category: "Real estate",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Ajanta Realty",
    title: "Ajanta Realty | Homes, offices and shops in Vadodara",
    description: "Flats, bungalows, offices and showrooms from Alkapuri to Bhayli. Visited before we show them.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajanta Realty | Homes, offices and shops in Vadodara",
    description: "Flats, bungalows, offices and showrooms from Alkapuri to Bhayli. Visited before we show them.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0c0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before first paint: dark is the default, light only if the visitor chose it.
// Also marks that JS is running so scroll-reveal content is never hidden without it.
const THEME_SCRIPT = `try{var d=document.documentElement;d.classList.add("js");if(localStorage.getItem("theme")==="light"){d.classList.add("light");document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#f4efe6")}}catch(e){}`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE_URL}/#agent`,
  name: SITE.name,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description: DEFAULT_DESCRIPTION,
  founder: { "@type": "Person", name: SITE.contactPerson },
  telephone: "+91-63545-00712",
  priceRange: "₹12 Lakh to ₹2.6 Crore",
  address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressRegion: "GJ", addressCountry: "IN" },
  areaServed: ["Alkapuri", "Akota", "Vasna-Bhayli", "Race Course", "Gotri", "Harni", "OP Road"].map(
    (a) => `${a}, Vadodara`
  ),
  sameAs: [SITE.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-paper text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
