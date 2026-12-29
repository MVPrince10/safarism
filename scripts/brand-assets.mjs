// Makes the browser icons and the link preview from the site's own drawings.
//   npm run build && npx next start -p 4702
//   node scripts/brand-assets.mjs http://localhost:4702 <path to playwright/index.mjs>
// sharp comes with next. Playwright is not a dependency here: point at any copy.
import sharp from "sharp";

const [base, playwright] = process.argv.slice(2);

// The logo cropped to what still reads at 16px: sun, acacia, hill.
const tree = "M22 74C15 68 20 58 29 60C32 50 45 48 52 52C60 46 74 48 78 56C88 53 98 58 97 67C102 74 94 82 86 80C78 84 72 82 68 86C66 92 66 98 70 110H50C54 98 54 92 50 86C42 82 28 84 22 74Z";
const hill = "M-10 104C30 92 80 94 130 104V134H-10Z";
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
<rect width="120" height="120" fill="#fdbe57"/>
<circle cx="60" cy="54" r="40" fill="#ee7f1f" stroke="#fbf6ea" stroke-width="8"/>
<g stroke="#fbf6ea" stroke-width="12" stroke-linejoin="round"><path d="${tree}"/><path d="${hill}"/></g>
<path fill="#1f3a18" d="${tree}${hill}"/></svg>`;
await sharp(Buffer.from(icon), { density: 400 }).resize(96).png().toFile("app/icon.png");
await sharp(Buffer.from(icon), { density: 400 }).resize(180).png().toFile("app/apple-icon.png");

// The first screen late in the afternoon, without the parts that go out of date.
const { chromium } = await import(playwright);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await page.clock.setFixedTime(new Date("2026-06-10T21:30:00Z"));
await page.goto(base);
await page.addStyleTag({ content: `
  .scene-home{min-height:630px!important;height:630px} .scene nav,.scene header button,.front a,.front p:first-child,.scene header p{display:none!important}
  .front p{font:400 34px var(--font-bowlby)!important} .front>div{padding-bottom:34px!important} .names{max-width:585px!important;margin-top:6px!important}
  .stratum .edge{display:none} .hills{height:300px!important} .tree{width:470px!important} .front>.sun{bottom:calc(100% + 272px)!important} .front>.birds{bottom:calc(100% + 370px)!important;right:36px!important} .scene header{padding-top:20px!important}` });
await page.waitForTimeout(500);
await sharp(await page.screenshot()).png({ palette: true, colours: 128 }).toFile("app/opengraph-image.png");
await browser.close();
