# Sebaghar — 24×7 Home Health Care, Mukundapur, Kolkata

Website for Sebaghar (সেবাঘর), a home health care service in Dinesh Nagar, Mukundapur, Kolkata:
home nursing, patient attendants, elderly care, ICU setup at home, physiotherapy, medical
equipment on rent, newborn care and lab tests at home.

Built with Next.js 16 (App Router), Tailwind CSS 4 and Motion.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp number, address, map, domain | `src/lib/site.ts` |
| Services (text, FAQs, SEO titles) | `src/lib/services.ts` |
| Areas served (local SEO pages) | `src/lib/areas.ts` |
| Home FAQs, shifts, "why us", manual reviews | `src/lib/content.ts` |
| Photos and banner slides | `src/assets/photos/`, `src/lib/photos.ts` |

## Live Google reviews (optional)

Copy `.env.example` to `.env.local` (or set them in the hosting dashboard):

- `GOOGLE_PLACES_API_KEY`: key with "Places API (New)" enabled
- `GOOGLE_PLACE_ID`: optional, looked up from the business name if empty

Reviews refresh every 6 hours. Without a key the site shows a "Read Google reviews" button.
This needs server hosting (e.g. Vercel), not a static export.

## SEO

Per-page titles and descriptions, canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph
image, and JSON-LD (MedicalBusiness, Service, FAQPage, BreadcrumbList). After launch, submit
`https://sebaghar.in/sitemap.xml` in Google Search Console.

Photo credits: see `CREDITS.md`.
