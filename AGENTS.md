# AGENTS.md

## Overview

`safarism` is the public website of **Safari Supermarket LLC**, a family-run grocery at 1324 Burton St SE, Grand Rapids, MI. Antoinette runs the store; Prince is remote admin. Live at **safarism.com** on AWS Amplify. It is a **brochure site**: open or closed, hours, address, phone, the foods and what people call them, and a contact form. Inventory, prices, ordering and accounting stay in Clover.

**Who it is for**: families from Burundi, Congo, Rwanda, Uganda, Tanzania, Kenya, Zambia and Malawi. Many read little English, some read little at all, on an older phone. A person who is not good with phones comes first, then the finish, then speed on an old phone.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # must exit 0 before pushing: a push to main IS production
npm run lint
npm test         # the open sign's clock, special days included
node scripts/foods.mjs <folder>   # new food paintings, named <food id>.webp
node scripts/brand-assets.mjs     # icons and the sharing picture
```

`scripts/check-pages.mjs` opens every page in every language against a running build (`npx next start -p 3709`) and fails on console errors, sideways scroll, clipped or cut words, first foods whose names miss the first screen (360x640, 1440x810, 1280x720), small text, short buttons, missing words, broken links or pictures, and any request to Formspree or another company. It needs `playwright-core`, which is not a dependency: pass its folder in `PLAYWRIGHT`. Parts: `phone,desk,sizes,first,sign,use,plain`, and `webkit` as the last argument for Safari's engine. Run it after any change to words, styles or pictures.

## Where to change things

- **Store facts and hours**: `lib/site.ts`. **Holiday hours**: `specialHours` in the same file, one line per date. The sign, the hours tables and the schema.org data follow by themselves.
- **Words**: `lib/words.json`, the word list exactly as the translators delivered it (languages, 136 phrases, food names per language). A correction from the family goes there and nowhere else. Do not translate anything yourself and never invent a food name: a food without a word in a language shows the names it has.
- **Foods**: `lib/foods.ts` (ids, aisles, the store's own names, extra words the finder answers to). How they lie on the home table: `lib/table.ts`.
- **Food paintings**: `public/foods/<id>-{400,600,800}.webp` and `lib/pictures.json`, both written by `scripts/foods.mjs`. A food without a painting gets a plain card.

## Architecture

- Next.js 15 App Router, React 19, TypeScript, one stylesheet (`app/globals.css`). No CSS framework.
- **Addresses**: English keeps `/`, `/products`, `/products/<food>`, `/contact`; the others put their code first (`/fr`, `/rw/products/beans`). One route, `app/[[...path]]`, reads the language and the page with `lib/paths.ts`, because the root layout needs the language and English has none in its address. All pages are prerendered; anything else is a 404 from `app/global-not-found.tsx` (an experimental Next flag, needed because no layout sits above the language).
- **Links are plain `<a>`**, not `next/link`: pages are small, nothing is prefetched on somebody's data plan, and they work without JavaScript.
- `components/page-script.tsx` prints one small self-contained script into each page: the open sign, today first in the hours, the remembered language, Back to the same spot. It runs before React loads. `lib/clock.ts` is printed with it, so keep both free of imports and outer names.
- Client components: only `finder.tsx` and `contact-form.tsx`. Without JavaScript the finder opens `/products` and the form posts by itself.
- `components/store-schema.tsx`: schema.org `GroceryStore` on every page, special days included. `app/sitemap.ts` lists every page in every language.
- `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.png`: static, made by `scripts/brand-assets.mjs`.
- `public/table/`: the wood, the boards, the enamel rims, the painted letters. `letters.webp` has the sign's white behind it on purpose: it covers the real text of the name when it arrives.
- `public/brand/`: the logo sources Prince supplied. `public/photos/store-1.jpg` is the only real photo of the store (`inside-800.webp` is its web size). The old `store-2.jpg` and `store-3.jpg` were not this store: removed, git keeps them, do not bring them back.

## Design: the market table

- Prince picked it on 2026-12-29: painted boards, a wooden table with lifelike foods, enamel signs, the store's own logo. Improve finish and ease, not the idea.
- **Ease rules**: text 18 px or more (1rem is 18 px), key facts 22 px or more on plain ground, buttons 56 px or more with a picture and a word, foods found by picture two across on a phone, nothing behind a swipe or a hover, Call and Directions always at the bottom of a phone, an obvious way back.
- Open is a sun on yellow, closed is a moon on red, always with the whole sentence: in several languages the two words look almost the same.
- Languages are listed by their own names, never by flags. Never label a button "Menu" (people read it as dishes).
- "Mawere" (millet, in Chichewa) appears only beside its picture.
- Type: Andika, made for people learning to read.
- No claims of halal, organic, homemade, "only", "best", delivery, prices, reviews or a founding year. Never "exotic" or "ethnic". No family names, no personal email address.

## Conventions

- Deploy = push to `main`; Amplify auto-builds. The app id lives in root `docs/architecture.md`.
- The Formspree address is shared on purpose. Never send a test message through it: intercept the request.
- `npm install` on a Mac may drop `@emnapi/*` from `package-lock.json`, and then `npm ci` fails on Amplify. After changing dependencies run `npm ci --dry-run`.
- Domain `safarism.com` is registered at Squarespace Domains (paid through 2029-02) with nameservers delegated to Route53. DNS records live in Route53, not Squarespace.
