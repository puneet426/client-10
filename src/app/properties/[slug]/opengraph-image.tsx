import { ImageResponse } from "next/og";
import { getListing, LISTINGS } from "@/data/listings";
import { C, HouseMark, ogFonts, publicImage } from "@/lib/og";

export const alt = "Property listed by Ajanta Realty, Vadodara";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LISTINGS.filter((l) => !l.sold).map((l) => ({ slug: l.slug }));
}

export default async function PropertyOg({ params }: { params: Promise<{ slug: string }> }) {
  const l = getListing((await params).slug)!;
  const photoPath = l.image ?? l.poster;
  const [fonts, photo] = await Promise.all([ogFonts(), photoPath ? publicImage(photoPath) : Promise.resolve(null)]);
  const deal = l.deal === "Sale" ? "FOR SALE" : l.deal === "Rent" ? "FOR RENT" : "PRE-LEASED";
  const lead = l.specs[0];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.paper, fontFamily: "Hanken" }}>
        <div style={{ width: 640, height: 630, display: "flex", position: "relative", background: C.ink, overflow: "hidden" }}>
          {photo ? (
            <img
              src={photo}
              alt=""
              width={640}
              height={630}
              style={{ width: 640, height: 630, objectFit: l.image ? "cover" : "contain" }}
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 56, color: C.paper, background: C.maroonDeep, width: "100%" }}>
              <span style={{ fontSize: 20, letterSpacing: 5, color: C.brass }}>{l.type.toUpperCase()}</span>
              <span style={{ fontFamily: "Bodoni", fontSize: 96, marginTop: 20 }}>{lead.value.split(" · ")[0]}</span>
              <span style={{ fontSize: 24, color: "rgba(244,239,230,.6)", marginTop: 8 }}>{lead.label}</span>
            </div>
          )}
          <div
            style={{
              position: "absolute",
              top: 32,
              left: 32,
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              background: C.paper,
              color: C.ink,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            {deal}
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "48px 52px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <HouseMark size={40} color={C.maroon} />
            <span style={{ fontFamily: "Bodoni", fontSize: 24, color: C.ink, letterSpacing: 2 }}>AJANTA REALTY</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 18, letterSpacing: 4, color: C.maroon, fontWeight: 600 }}>
              {l.locality.toUpperCase()} · VADODARA
            </span>
            <span style={{ fontFamily: "Bodoni", fontSize: l.title.length > 32 ? 48 : 56, lineHeight: 1.05, color: C.ink, marginTop: 16 }}>
              {l.title}
            </span>
            <span style={{ fontSize: 22, color: C.muted, marginTop: 14 }}>{l.address}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", borderTop: `1px solid #d9cfbf`, paddingTop: 22 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <span style={{ fontFamily: "Bodoni", fontSize: 54, color: C.maroon }}>{l.priceValue === null ? "Price on request" : l.price}</span>
              {l.priceValue !== null && l.priceNote && <span style={{ fontSize: 20, color: C.muted }}>{l.priceNote}</span>}
            </div>
            <span style={{ fontSize: 20, color: C.ink, marginTop: 10, fontWeight: 600 }}>
              {lead.label}: {lead.value} · Call +91 63545 00712
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
