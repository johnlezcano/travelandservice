# Travel & Service website rebuild

Production-oriented bilingual rebuild for Travel and Service S.A.S. The primary site is Spanish, with a complete English route tree under `/en`.

## What is included

- Next.js App Router + TypeScript
- Spanish-first bilingual site with ES/EN switch
- Mobile, tablet and desktop responsive layouts
- International travel and evergreen destination pages
- Group travel, visa assistance and special transport funnels
- WhatsApp calls to action with service-specific starter messages
- Lead forms with success/error states and honeypot spam field
- Sanity CMS schemas for trips, destinations, testimonials, FAQs and site imagery
- Automatically hidden expired trips when CMS departure dates pass
- Wompi Web Checkout integration architecture for secure online payments
- GA4 consent-aware loader
- SEO metadata, canonical URLs, hreflang, Open Graph image, robots.txt and sitemap.xml
- Privacy, terms, FAQ and custom 404 pages
- Embedded Sanity Studio at `/studio`

## Local development

1. Install Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Build checks

Run:

```bash
npm run typecheck
npm run qa
npm run build
```

The included QA script verifies critical project files and the Wompi SHA256 integrity-signature algorithm against the official Wompi example.

## Content editing

The public site works without Sanity by using safe fallback destination content with no fabricated live prices or departure dates. Connect Sanity to make live trips, destination images, homepage imagery, FAQs and testimonials editable without code.

See `DEPLOYMENT.md` for the exact Vercel environment variables and launch sequence.

## Important launch notes

- Replace `public/logo.svg` with the original approved Travel & Service logo when the source asset is available. Keep the same filename to avoid code changes.
- Upload real licensed/customer travel photography in Sanity before final production QA.
- Confirm the current RNT and final legal/business information before publishing it.
- Lead forms need a Formspree endpoint or webhook URL before they can deliver inquiries.
- Online payments need Wompi merchant credentials before they can process payments.
- GA4 and Search Console need their real Google identifiers.
- Instagram currently links to `@agenciadeviajestys`; an automated live-post feed is intentionally not enabled without Meta/API credentials.
