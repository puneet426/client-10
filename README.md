# Ajanta Realty

Website for Ajanta Realty, a real estate firm in Vadodara (Parth Makwana, +91 63545 00712).

Built with Next.js 16, React 19 and Tailwind CSS 4. Fonts are Bodoni Moda (headings) and Hanken Grotesk (text), loaded through `next/font`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

1. Import this GitHub repo in Vercel. It detects Next.js on its own, so keep the default settings.
2. Deploy. The sitemap, canonical links and share previews pick up the Vercel production domain automatically.
3. When a custom domain is connected, add an environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://ajantarealty.in`) and redeploy, so search engines and share previews use that domain.
4. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## SEO and link previews

- Each page has its own title, description and canonical URL. Property pages also carry schema.org `RealEstateListing` and breadcrumb data.
- Shared links show a 1200×630 preview card on WhatsApp, Facebook, LinkedIn and X. The homepage uses the hero image. Each property gets its own card with its photo, price and area, generated at build time from `src/data/listings.ts`.
- Favicon, Apple touch icon and web manifest use the house mark from the logo (`src/app/icon.svg`).
- `sitemap.xml` and `robots.txt` are generated from the listings.

## Where things live

- `src/data/listings.ts`: every property. Add, edit or mark one `sold: true` here and the home page, listing page and detail page all update.
- `src/data/site.ts`: phone number, WhatsApp number and Instagram link.
- `public/images/properties/`: property photos. Add a photo here and point a listing's `image` at it.
- `public/images/instagram/`: Instagram posts used in the feed strip and as posters on listings without a clean photo.
- `public/media/hero.mp4`: the hero video.

Enquiry forms open WhatsApp with the visitor's details filled in, so there is no backend or email setup to maintain.
