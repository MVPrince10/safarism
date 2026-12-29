# safarism — Context

## Current state

The site is live at **safarism.com**. Amplify app `d19tdnpxsxl0d8` builds `main`; the apex serves directly and `www` redirects to it. Store facts live in `lib/site.ts`, foods in `lib/foods.ts`. The cut-paper rebuild (a702) is on branch `a702-cut-paper-site` and goes live when it is merged to `main`.

The shared Formspree endpoint is intentional. Prince wants Safari enquiries in his inbox. Do not propose a Safari-specific form or route submissions to Antoinette.

Local search (2026-12-21, a507): every page carries schema.org `GroceryStore` data; `/products` lists what the store carries; the home page shows a Google map. The Google listing exists as "SAFARI SUPERMARKET LLC" with the right phone; Yelp, Apple Maps, MapQuest and Yellow Pages show an old phone, (616) 334-3826.

## Loose end

`public/brand/logowithaddress.png` and `public/brand/mark2.png` remain untracked and unused. Their deletion still needs an operator decision.
