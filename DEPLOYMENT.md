# Deployment and launch guide

GitHub and Vercel are already available, so this guide starts from the finished project files.

## 1. Put the project in GitHub

1. Unzip the project.
2. Open the existing GitHub repository in your browser.
3. Choose **Add file** -> **Upload files**.
4. Upload the CONTENTS of the unzipped project folder so `package.json` is at the repository root.
5. Enter a commit message such as `Travel and Service website rebuild`.
6. Click **Commit changes**.

If the Vercel project is already connected to that repository, Vercel should automatically create a deployment after the commit.

## 2. Vercel project settings

In Vercel:

1. Open the project.
2. Go to **Settings** -> **Build and Deployment**.
3. Framework Preset should be **Next.js**.
4. Leave the standard Next.js build settings unless Vercel has a specific reason to change them.
5. Go to **Settings** -> **Environment Variables**.

Start with:

- `NEXT_PUBLIC_SITE_URL` = the final production URL. Before DNS cutover, use the Vercel production URL for testing; switch to `https://www.travelandservice.com.co` at final launch.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` = `573003549825` unless the business gives you a different final WhatsApp number.

Every time environment variables change, redeploy so the new values are used.

## 3. Connect Sanity CMS

Sanity is optional for the first technical deployment but recommended before launch because packages change frequently.

1. Create a Sanity account/project at Sanity.io.
2. Create a production dataset named `production`.
3. Copy the Sanity Project ID.
4. In Vercel Environment Variables add:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your Sanity project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
5. In Sanity project settings, add the production website origin and Vercel preview origin to CORS origins as needed.
6. Redeploy Vercel.
7. Open `/studio` on the deployed site and sign in to Sanity.
8. Create or edit Trips, Destinations, Site Settings, FAQs and Testimonials.

A private read token is supported through `SANITY_API_READ_TOKEN`, but the current public content model can work from a public read dataset. If you make the dataset private, add the token to Vercel.

## 4. Make the lead forms send notifications

Simplest option: Formspree.

1. Create a Formspree form for the business.
2. Configure the business notification email inside Formspree.
3. Copy the Formspree form endpoint, for example `https://formspree.io/f/xxxxx`.
4. In Vercel add `FORMSPREE_ENDPOINT` with that full endpoint.
5. Redeploy.
6. Submit every form type from the deployed site and confirm the email notification arrives.

The site can also send the same lead JSON to another service/CRM by setting `LEAD_WEBHOOK_URL`.

## 5. Enable Wompi online payments

Do not add payment credentials until the business has an approved Wompi merchant account.

In Vercel add:

- `WOMPI_PUBLIC_KEY`
- `WOMPI_INTEGRITY_SECRET`
- `WOMPI_EVENTS_SECRET`

The site creates the required SHA256 integrity signature on the server and sends the customer to Wompi Web Checkout. Raw card information never passes through this website.

For testing, use Wompi test credentials. The status endpoint automatically chooses Wompi sandbox for `pub_test_` keys and production for production keys.

For Wompi events, configure the merchant webhook URL as:

`https://YOUR-DOMAIN/api/wompi/webhook`

If you later want verified payment events forwarded to a CRM/accounting automation, set `PAYMENT_EVENT_FORWARD_URL`.

Before accepting real money, make at least one successful and one failed/cancelled test payment and verify the result page and Wompi dashboard agree.

## 6. Google Analytics 4

1. In Google Analytics create or select the GA4 property.
2. Create a Web data stream for the production domain.
3. Copy the Measurement ID (`G-XXXXXXXXXX`).
4. In Vercel add `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
5. Redeploy.
6. Open the site, accept analytics cookies, then use GA4 Realtime/DebugView or Google's tag tools to confirm a page view is detected.

The code loads GA4 only after analytics cookie consent and avoids inserting a duplicate tag itself.

## 7. Google Search Console

Prefer a Domain property so both root and `www` are covered.

1. Create the Domain property for `travelandservice.com.co`.
2. Google will provide a DNS TXT verification value.
3. Add that TXT record at the DNS provider during the DNS stage.
4. Verify in Search Console.
5. Submit `https://www.travelandservice.com.co/sitemap.xml` after the final domain is live.

There is also optional HTML verification support: put Google's token in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploy.

## 8. Domain and DNS - do this only after final QA

Do not change the current domain records until the Vercel preview/production deployment has been fully tested.

At cutover:

1. In Vercel go to **Settings** -> **Domains**.
2. Add both `travelandservice.com.co` and `www.travelandservice.com.co`.
3. Vercel will display the exact DNS records required for that project.
4. At the domain's actual DNS provider, create ONLY the records Vercel currently requests.
5. Preserve all MX, SPF, DKIM and DMARC records used for business email.
6. Return to Vercel and wait for both domains to show valid configuration and SSL/HTTPS.
7. Choose the preferred canonical domain (the code currently assumes `https://www.travelandservice.com.co`).
8. Confirm the other hostname redirects to the preferred hostname.

Because DNS targets can vary by Vercel configuration, use the exact values shown in Vercel at cutover rather than copying old generic A/CNAME values from a guide.

## 9. Final content/assets before launch

Before production cutover, obtain and review:

- Original approved logo file
- Real travel/group photos with usage rights
- Current RNT and any legally required tourism registration display
- Final business email and other social accounts
- Customer testimonials/reviews with permission
- Current package prices and departure dates
- Final visa countries/services actually offered
- Business legal review of privacy/terms/data-treatment text

## 10. Final QA checklist on the deployed URL

Test desktop, tablet and mobile. Test every navigation item, language switch, WhatsApp CTA, form, destination page and internal link. Confirm no placeholder content appears. Test Wompi in test mode if configured. Confirm HTTPS, root/www redirect, canonical tags, hreflang, Open Graph preview, `/robots.txt`, `/sitemap.xml`, favicon, GA4 detection and Search Console sitemap submission.
