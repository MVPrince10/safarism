// One-off generator for the brand-derived static assets. Re-run after the
// source logo or the paintings change:
//   node scripts/brand-assets.mjs
// Uses sharp (already present via next's optional deps — no extra install).
import sharp from "sharp";

const CREAM = "#FBF6EA";
const MARK = "public/brand/mark.png";

// Favicon / touch icon: the mark centred on a cream square. The mark is a wide
// landscape shape, so we scale to ~82% of the square's width.
async function icon(size, out) {
  const inner = Math.round(size * 0.84);
  const mark = await sharp(MARK).resize({ width: inner }).png().toBuffer();
  const { height } = await sharp(mark).metadata();
  await sharp({ create: { width: size, height: size, channels: 4, background: CREAM } })
    .composite([{ input: mark, left: Math.round((size - inner) / 2), top: Math.round((size - height) / 2) }])
    .png()
    .toFile(out);
  console.log("wrote", out);
}

// OpenGraph card, 1200x630: the shop sign over the table, as on the home page.
async function og(out) {
  const W = 1200, H = 630, TOP = 300;
  const at = async (file, width, left, top) => ({ input: await sharp(file).resize({ width }).png().toBuffer(), left, top });
  const plate = await sharp("public/table/rim.webp").metadata();
  // the sign's rim stretched in nine parts would need a browser; its corners stay true if only the middle is stretched
  const [w, h, c] = [900, 268, 96];
  const part = async (left, top, width, height, W2, H2, x, y) => ({ input: await sharp("public/table/rim.webp").extract({ left, top, width, height }).resize(W2, H2, { fit: "fill" }).png().toBuffer(), left: 150 + x, top: 16 + y });
  const [pw, ph] = [plate.width, plate.height];
  const sign = await Promise.all([
    part(0, 0, c, c, c, c, 0, 0), part(c, 0, pw - 2 * c, c, w - 2 * c, c, c, 0), part(pw - c, 0, c, c, c, c, w - c, 0),
    part(0, c, c, ph - 2 * c, c, h - 2 * c, 0, c), part(c, c, pw - 2 * c, ph - 2 * c, w - 2 * c, h - 2 * c, c, c), part(pw - c, c, c, ph - 2 * c, c, h - 2 * c, w - c, c),
    part(0, ph - c, c, c, c, c, 0, h - c), part(c, ph - c, pw - 2 * c, c, w - 2 * c, c, c, h - c), part(pw - c, ph - c, c, c, c, c, w - c, h - c),
  ]);
  await sharp({ create: { width: W, height: H, channels: 3, background: "#c09c70" } })
    .composite([
      { input: await sharp("public/table/boards.webp").extract({ left: 0, top: 0, width: W, height: TOP }).toBuffer(), left: 0, top: 0 },
      { input: await sharp("public/table/planks.webp").extract({ left: 0, top: 200, width: W, height: H - TOP }).toBuffer(), left: 0, top: TOP },
      { input: { create: { width: W, height: 5, channels: 3, background: "#2a1c10" } }, left: 0, top: TOP - 5 },
      ...sign,
      { ...(await at("public/table/mark.webp", 268, 230, 66)), blend: "multiply" }, // their white lets the plate through
      { ...(await at("public/table/letters.webp", 376, 580, 66)), blend: "multiply" },
      await at("public/foods/cassava-leaves-800.webp", 300, 10, 318),
      await at("public/foods/beans-800.webp", 420, 740, 390),
      await at("public/foods/green-bananas-800.webp", 390, 320, 312),
    ])
    .png({ palette: true, quality: 90 })
    .toFile(out);
  console.log("wrote", out);
}

await icon(64, "app/icon.png");
await icon(180, "app/apple-icon.png");
await og("app/opengraph-image.png");
