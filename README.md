# Ajanta Realty

Website for Ajanta Realty, a real estate firm in Vadodara (Parth Makwana, +91 63545 00712).

Built with Next.js 16, React 19 and Tailwind CSS 4. Fonts are Bodoni Moda (headings) and Hanken Grotesk (text), loaded through `next/font`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production use `npm run build` and `npm start`, or deploy the folder to Vercel as is.

## Where things live

- `src/data/listings.ts`: every property. Add, edit or mark one `sold: true` here and the home page, listing page and detail page all update.
- `src/data/site.ts`: phone number, WhatsApp number and Instagram link.
- `public/images/properties/`: property photos. Add a photo here and point a listing's `image` at it.
- `public/images/instagram/`: Instagram posts used in the feed strip and as posters on listings without a clean photo.
- `public/media/hero.mp4`: the hero video.

Enquiry forms open WhatsApp with the visitor's details filled in, so there is no backend or email setup to maintain.
