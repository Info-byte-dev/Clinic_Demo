# Aanya Dental Care — Jaipur Multi-Location Dental Clinic (Demo)

A calm, responsive, production-ready portfolio demo website for a hypothetical 3-location dental clinic in **Jaipur, Rajasthan** (C-Scheme, Vaishali Nagar, and Mansarovar).

> **Note:** This is a portfolio demonstration. Clinic names, doctor profiles, registration numbers, addresses, phone numbers, and testimonials are clearly marked placeholders.

## Tech Stack

- **Next.js (App Router)** + **TypeScript** + **Tailwind CSS v4**
- **Framer Motion** (subtle scroll reveals, accordion, animated counters, respects `prefers-reduced-motion`)
- **React Hook Form** + **Zod** (client & server validation)
- **Resend** for transactional email notifications (automatically logs to console in dev when `RESEND_API_KEY` is unset)
- **Lucide React** icons, `next/font`, `next/image`

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in any keys you have:
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Environment Variables (`.env.local`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Optional (logs to console if unset) | Sends clinic notification & patient confirmation emails via Resend |
| `EMAIL_FROM` | Optional | Verified sender address for Resend |
| `DEFAULT_NOTIFY_EMAIL` | Optional | Fallback inbox for contact & appointment requests |
| `PEXELS_API_KEY` | Required for `images:assign` | Fetches stock clinic photography from Pexels |
| `UNSPLASH_ACCESS_KEY` | Fallback for `images:assign` | Fallback stock photography source |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics 4 measurement ID |

## Fetching Stock Clinic Photography

Run the image assignment script once you have added `PEXELS_API_KEY` (or `UNSPLASH_ACCESS_KEY`) to `.env.local`:

```bash
npm run images:assign
```

Useful flags:
- `npm run images:assign -- --force` — re-download and overwrite existing files
- `npm run images:assign -- --only "doctors"` — fetch only matching entries

Photos are saved to `public/images/` and photographer credits are recorded in `src/data/image-credits.json`.

## Editing Content & Data Files

All clinic content lives in typed TypeScript files:
- `src/config/site.ts` — clinic name, tagline, phones, disclaimers, navigation, stats
- `src/data/locations.ts` — Jaipur centres, addresses, hours, Google Maps embeds, parking info
- `src/data/treatments.ts` — 12 dental treatments, steps, duration, aftercare, and FAQs
- `src/data/doctors.ts` — fictional doctor profiles, qualifications, registration placeholders, OPD timings
- `src/data/testimonials.ts` — demo placeholder patient feedback
- `src/data/faqs.ts` — general patient FAQs
- `src/data/gallery.ts` — clinic & equipment gallery items

### Adding a New Location
1. Add a new `LocationItem` object to `src/data/locations.ts`.
2. Add OPD slots referencing the new location's `id` in `src/data/doctors.ts`.
3. Include the new location's `id` in `availableLocationIds` inside `src/data/treatments.ts`.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com) (Free Hobby plan works out of the box).
3. Add `RESEND_API_KEY`, `EMAIL_FROM`, and `DEFAULT_NOTIFY_EMAIL` in Vercel Project Settings → Environment Variables.
4. Deploy:
   ```bash
   npx vercel --prod
   ```
