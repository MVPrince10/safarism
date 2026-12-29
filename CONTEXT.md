# safarism: Context

## Current state

Live at **safarism.com**: Amplify app `d19tdnpxsxl0d8` builds `main`; the apex serves directly and `www` redirects to it.

The market table redesign (2026-12-29, a709) is on the branch `a709-market-table`: all pages, eleven languages, an address for each. It waits for Prince's look and his go.

The shared Formspree endpoint is intentional. Prince wants Safari enquiries in his inbox. Do not propose a Safari-specific form or route submissions to Antoinette.

The Google listing exists as "SAFARI SUPERMARKET LLC" with the right phone; Yelp, Apple Maps, MapQuest and Yellow Pages show an old phone, (616) 334-3826.

## Before or soon after it goes live

- Holiday hours from the store, into `specialHours` in `lib/site.ts`.
- The family reads the word list (`check-with-family.md` in activity a707). Tshiluba and Kikongo are the least sure.
- Antoinette and two or three customers try it on their own phones.
- Paintings for the foods that still show a plain card: `lib/pictures.json` lists the ones that have one.

## Loose end

`public/brand/logowithaddress.png` and `public/brand/mark2.png` sit untracked and unused in the main checkout. `public/photos/store-2.jpg`, `store-3.jpg` and `public/brand/lockup.webp` are tracked but no longer used. Their deletion needs an operator decision.
