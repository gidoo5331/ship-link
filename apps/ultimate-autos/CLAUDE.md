@AGENTS.md

# ShipLink — apps/ultimate-autos

The public website for **Ultimate Autos** (East Legon, Accra), a car business offering four services from its flyer: **Buy, Sell, Rent, Import**. It is a separate deployment from `apps/website` (Frank Ventures), started as a copy of it.

**For now it does not use the ShipLink backend** (to avoid hosting charges). Content is edited in Keystatic and forms go to Formspree. `lib/content.ts` and `lib/leads.ts` are the only files that know this; moving to the backend later means swapping those two (see `apps/website/lib/` for the API versions).

## Content (Keystatic, at /keystatic)

`keystatic.config.ts` defines:
- **Company details** singleton → `content/company.json` (name, slogan, phone, address, hero text…). Wording is from the flyer; the hero intro and About text were written for the site and need the company's OK.
- **Cars** collection → `content/cars/*.json`, photos in `public/images/cars/`. Each car can be **for sale** (price in USD or GHS, optional "imported to order" delivery time) and/or **for rent** (rate per day/week/month + notes). `/cars` lists for-sale cars, `/rent` lists for-rent cars; `/cars/[slug]` shows both prices and its form has a Buy/Rent switch when both apply.

Storage is `local` in development; the deployed site needs `cloud` or `github` (see `.env.example`).

## Forms → Formspree

Every form calls `submitLead()` in `lib/leads.ts`, which posts to `NEXT_PUBLIC_FORMSPREE_URL` with an email subject like "Rent: 2021 Toyota Camry", "Sell my car" or "Import request". Sell, Import and Contact put their details in a `Request` line prefixed `SELL MY CAR:`, `IMPORT REQUEST:` or `MESSAGE:`.

## Branding

Navy `--navy`, royal blue `--royal` and a gold accent `--gold` (Tailwind `bg-navy`, `text-royal`, `text-gold`, …) in `app/globals.css`; Montserrat headings, Inter body. The logo is the flyer's shield (`public/images/company/logo.png`, set in Keystatic); it has a white background, so `components/layout/wordmark.tsx` puts it on a white tile over dark backgrounds.

The home hero follows the "Ultimate Autos website" design canvas (Home artboard): headline, pill, gold ticks and the flyer's blue car, cut out to `public/images/hero/hero-car.png`.

## Stack

Next.js App Router, TypeScript, Tailwind v4 + shadcn/ui, React Hook Form + Zod, Keystatic, Formspree.
