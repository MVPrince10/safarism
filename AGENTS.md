# AGENTS.md

## Overview

`safarism` is the public website for **Safari Supermarket LLC**, a family-run grocery at 1324 Burton St SE, Grand Rapids, MI. Antoinette runs the store; Prince is remote admin. Live at **safarism.com** on AWS Amplify. It does three jobs: say whether the store is open, get people there (Directions, Call), and find a food by whatever name they know. Inventory, ordering, delivery apps and accounting stay in Clover.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # must exit 0 before pushing — a push to main IS production
npm run lint
npm test         # open/closed logic and the finder (node --test, no dependency)
```

## Architecture

- Next.js 15 App Router, React 19, Tailwind v4 (`@theme` tokens in `app/globals.css`), TypeScript. All pages are prebuilt.
- `lib/site.ts`: store facts (address, phone, hours, Formspree endpoint). `lib/foods.ts`: every food, its names, its aisle, and `findFoods()`. Pages, tables and structured data read from these two.
- `lib/clock.ts`: `storeState()` answers "open now?" on America/Detroit time. `app/layout.tsx` also prints this function's **source** into the page so the sky is right before the first paint, so it must not use anything defined outside itself. The tests run that printed copy.
- `components/store-clock.tsx`: keeps the sky and the open line current after load. `components/scene.tsx`: the landscape at the top of every page, with the header. `components/edge.tsx`: the hill line between two blocks. `components/food-art.tsx`: the twelve food drawings; put them on a coloured ground, never on bare cream. `components/finder.tsx`: search box and results; `?q=` in the address opens a search.
- `components/footer.tsx` is also the `#visit` block (hours, address, phone) on every page.
- `components/contact-form.tsx` posts JSON to Formspree with `_subject` "Safari Supermarket website: new message".
- `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.png`: static, made by `scripts/brand-assets.mjs` (its header says how). Next picks them up by filename.
- `public/brand/mark.png` (the logo) and `public/brand/lockup.webp` came from Prince. `public/photos/store-1.jpg` (810x540) is the only real photo of the store: never show it wider than about 440 px, and never use stock photos beside it.
- `amplify.yml`: nvm 24, `npm ci`, `npm run build`, artifacts `.next`.

## Design system: the logo's own world

The logo is a flat cut-paper landscape, and the whole site is built in that language.

- **The scene.** Sky, sun, ridges, hills and acacia, redrawn as SVG. `html[data-phase]` (morning, midday, dusk, night) sets the colours, `--p` and `--h` place the sun. Open means day, closed means night. Never fake the time.
- **Cut lines.** Where two pieces of paper meet there is a cream line, `--cut` wide. Blocks of the page are hills: put an `<Edge>` on top of each new colour. No straight dividers, hairlines, gradients or shadows.
- **One food, many names.** The name people use at home is the headline; English is the caption. On the home page every name is sized to fill its column, from the word widths in `app/page.tsx` (`EM`). A new name there needs its width.
- **Colour.** Tokens are sampled from the logo and commented in `app/globals.css`. Text is ink on light paper and cream on forest or rust. Body text keeps 4.5 to 1. Never set text in amber or sun.
- **Type.** `Bowlby One` for names, headings and buttons; `Source Sans 3` for reading. Two families.
- **Food drawings.** 240 x 240, flat pieces with a cream edge (`Cut`), a second flat tone for shade, colours from the `C` list. A drawing must be known at a glance without its label. No brands or packaging.
- **Paper shapes.** `.paper` gives the slightly uneven corners for buttons, tiles and fields.
- **Motion.** Hills and sun rise once, birds drift, drawings settle as they scroll in. CSS only, all of it off for reduced motion. No scroll hijacking.
- Do not use masks, animal prints, tribal patterns or emoji.

## Food names

Names come from the store's item list. Names marked `(+)` in `lib/foods.ts` were added from these sources; keep to that standard for new ones:

- Swahili (kisamvu, muhogo, kiazi kitamu, mahindi, mchicha, mtama, maharage, karanga, mchele, mawese, mbuzi, kuku, chai, asali, nyanya) and Kinyarwanda ikijumba, inyanya, umuceri, inkoko, icyayi, ubuki: English Wiktionary entries.
- Imyumbati, ibishyimbo, imbwija: University of Wisconsin, *Kinyarwanda Crops and Foods*. Ibijumba (plural of ikijumba): Kyoto University word list. Ubunyobwa: Arkansas Department of Health food list in Kinyarwanda.
- Where names are used: Wikipedia *Sombe*, *Isombe*, *Matoke*; Wiktionary *sombe*, *mpondu*. Saka saka: Atlas Obscura.

## Conventions

- Deploy = push to `main`; Amplify auto-builds. The app id lives in root `docs/architecture.md`.
- Tone: plain, warm, short sentences, no slogans, no dashes as punctuation. Do not claim halal, organic, homemade, "the only", "best", delivery, online ordering or prices. Real facts only — if hours/phone change, change `lib/site.ts`.
- No personal email address on the site: the phone number and the form are the ways in.
- Domain `safarism.com` is registered at Squarespace Domains (paid through 2029-02) with nameservers delegated to Route53 — DNS records live in Route53, not Squarespace.
