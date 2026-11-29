import { ImageResponse } from "next/og";
import { C, HouseMark, ogFonts, publicImage } from "@/lib/og";

export const alt = "Properties for sale and rent in Vadodara, Ajanta Realty";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const [fonts, bg] = await Promise.all([ogFonts(), publicImage("media/hero-poster.jpg")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: C.ink, fontFamily: "Hanken" }}>
        <img src={bg} alt="" width={1200} height={675} style={{ position: "absolute", inset: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(23,19,14,0.94) 0%, rgba(23,19,14,0.82) 45%, rgba(23,19,14,0.35) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <HouseMark size={52} color={C.brass} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "Bodoni", fontSize: 30, color: C.paper, letterSpacing: 2 }}>AJANTA REALTY</span>
              <span style={{ fontSize: 13, color: "rgba(244,239,230,.65)", letterSpacing: 6, marginTop: 4 }}>BUY · SELL · RENT · INVEST</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Bodoni", fontSize: 84, lineHeight: 1, color: C.paper }}>
              <span>The right address</span>
              <span>in Vadodara,</span>
              <span style={{ fontStyle: "italic", color: C.brass }}>found for you.</span>
            </div>
            <span style={{ marginTop: 26, fontSize: 24, color: "rgba(244,239,230,.8)", maxWidth: 640 }}>
              Flats, bungalows, offices and showrooms from Alkapuri to Bhayli.
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(244,239,230,.25)", paddingTop: 22 }}>
            <span style={{ fontSize: 22, color: C.paper, fontWeight: 600 }}>+91 63545 00712</span>
            <span style={{ fontSize: 18, color: "rgba(244,239,230,.7)" }}>Alkapuri · Akota · Vasna-Bhayli · Race Course · Gotri · Harni</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
