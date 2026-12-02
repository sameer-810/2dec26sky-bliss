# Sky Bliss Shipping Agency — website

Multilingual (English, Arabic, Persian) corporate website for Sky Bliss Shipping Agency Pvt. Ltd., rebuilt from the content of skyblissindia.com and the company profile brochure.

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Motion for React · Nodemailer.

## Run

```bash
npm install
cp .env.example .env.local   # fill in SMTP settings
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm test                     # enquiry validation tests + translation shape check
npm run typecheck
```

## Structure

| Path | Purpose |
|------|---------|
| `src/content/company.ts` | Verified company facts: phones, email, addresses, branches, ports, container types, service list, gallery images |
| `src/i18n/dictionaries/{en,ar,fa}.ts` | All page text. `en.ts` is the source; `ar`/`fa` are type-checked against it and `npm test` checks array lengths |
| `src/app/[locale]/…` | Pages: home, about, services, services/[slug] (8), gallery, contact |
| `src/app/api/contact/route.ts` | Enquiry endpoint: validation, honeypot, minimum fill time, rate limit, SMTP delivery |
| `src/components/` | Header, Footer, LanguageSwitcher, Hero, NetworkMap, Gallery, ContactForm, shared sections, motion wrappers |
| `src/middleware.ts` | Redirects `/` and un-prefixed paths to the saved (`NEXT_LOCALE` cookie) or browser language |

## Languages

URLs are `/en/…`, `/ar/…`, `/fa/…`. Arabic and Persian render right-to-left with IBM Plex Sans Arabic and Vazirmatn. The switcher keeps the current page and remembers the choice for a year. Each page has hreflang alternates, and the sitemap lists all three languages.

To change text, edit `en.ts` and the same key in `ar.ts` and `fa.ts`, then run `npm test`.

## Contact form

Enquiries are emailed to `ENQUIRY_TO` through the SMTP account in `.env.local`. When SMTP is not configured or sending fails, the visitor sees an error with the phone and email, never a false success.

## Items for the company to confirm

1. **Office address.** The contact page and brochure list *204 & 205, B Wing, Mahaavir Icon, Sector 15, CBD Belapur* as head office; the old site footer lists *Office No. 41B, Neco Chambers, Sector 11, CBD Belapur*. Both are shown, labelled, and the map uses Mahaavir Icon. Once confirmed, delete `footerAddress` in `company.ts` and its block on the contact page.
2. **Statistics.** Only figures the company states are used: 22 countries, 65+ ports and ICDs, team experience of 20+ years, 4 branches (Mundra, Chennai, Hazira, Ludhiana). The old site's counters (01 years, 01 branch, 100+ clients, 2 warehouses) and percentage bars (96%, 95%, 99%, 98%) looked like template placeholders and were not used.
3. **Tracking.** The old site's "Traceability" text (real-time container tracking, warehouse management systems) is generic template copy and is not presented as a capability.
4. **Skype.** The field is kept from the original form but made optional; Microsoft retired Skype in May 2025. Consider replacing it with WhatsApp.
5. **WhatsApp.** Not added; provide an approved number to enable it.
6. **Translations.** Arabic and Persian were written for this site and should be reviewed by a native-speaking staff member, especially shipping terms and the company name rendering.
7. **Brochure** (`public/documents/sky-bliss-company-profile.pdf`, 6.6 MB) says the company is "three years old"; its date is unknown, so no founding year is shown.
