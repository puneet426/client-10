import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE } from "@/data/site";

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
  title: {
    default: "Ajanta Realty | Homes, offices and shops in Vadodara",
    template: "%s | Ajanta Realty Vadodara",
  },
  description:
    "Flats, bungalows, offices, showrooms and pre-leased property across Alkapuri, Akota, Vasna-Bhayli, Race Course, Gotri and Harni. Call Ajanta Realty on +91 63545 00712.",
  openGraph: {
    title: "Ajanta Realty, Vadodara",
    description: "Homes, offices and shops across Vadodara, visited before we show them.",
    images: ["/media/hero-poster.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#17130e",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: SITE.name,
  telephone: "+91-63545-00712",
  address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressRegion: "GJ", addressCountry: "IN" },
  areaServed: ["Alkapuri", "Akota", "Vasna-Bhayli", "Race Course", "Gotri", "Harni", "OP Road"].map(
    (a) => `${a}, Vadodara`
  ),
  sameAs: [SITE.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${hanken.variable}`}>
      <body className="min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
