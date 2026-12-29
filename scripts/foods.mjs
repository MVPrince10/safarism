// Sizes the food paintings for the site: node scripts/foods.mjs <folder of <food id>.webp>
// Writes public/foods/<id>-400.webp, -600.webp and -800.webp, and lib/pictures.json with each width and height.
// A food without a painting gets a plain card, so run this again whenever new ones arrive.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
if (!from) throw new Error("Which folder? node scripts/foods.mjs <folder>");
const words = JSON.parse(fs.readFileSync("lib/words.json", "utf8"));
const file = "lib/pictures.json";
const pictures = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};

for (const name of fs.readdirSync(from).filter((n) => n.endsWith(".webp"))) {
  const id = path.basename(name, ".webp");
  if (!words.foods[id]) throw new Error(`${name}: no food has this id`);
  const input = path.join(from, name);
  const { width, height } = await sharp(input).metadata();
  for (const w of [400, 600]) await sharp(input).resize({ width: w }).webp({ quality: 76, alphaQuality: 85, effort: 6 }).toFile(`public/foods/${id}-${w}.webp`);
  fs.copyFileSync(input, `public/foods/${id}-800.webp`);
  if (width !== 800) await sharp(input).resize({ width: 800 }).webp({ quality: 82, effort: 6 }).toFile(`public/foods/${id}-800.webp`);
  pictures[id] = [800, Math.round((height * 800) / width)];
}
fs.writeFileSync(file, JSON.stringify(Object.fromEntries(Object.entries(pictures).sort()), null, 1) + "\n");
console.log(Object.keys(pictures).length, "of", Object.keys(words.foods).length, "foods have a picture");
