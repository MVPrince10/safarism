// Opens every page in every language and fails on: console errors, sideways scroll, clipped or tiny text, short buttons,
// missing words, anything under the bottom bar, broken links or pictures, and any request to Formspree or another company.
//   npm run build && npx next start -p 3709
//   PLAYWRIGHT=<folder of playwright-core> node scripts/check-pages.mjs [http://localhost:3709] [part,part] [webkit]
import path from "node:path";
import { pathToFileURL } from "node:url";
import fs from "node:fs";

const [base = "http://localhost:3709", only, engine = "chromium"] = process.argv.slice(2);
const kit = process.env.PLAYWRIGHT ? pathToFileURL(path.join(process.env.PLAYWRIGHT, "index.mjs")).href : "playwright-core";
const browser = await (await import(kit))[engine].launch();
const words = JSON.parse(fs.readFileSync("lib/words.json", "utf8"));
const langs = words.languages.map((l) => l.code);
const foods = Object.keys(words.foods);
const site = (lang, page = "") => "/" + [lang === "en" ? "" : lang, page].filter(Boolean).join("/");
const OPEN = "2026-12-29T19:00:00Z"; // a Tuesday afternoon at the store

let failed = 0;
let opened = 0;
const seen = new Set();
const fail = (m) => { if (!seen.has(m)) { seen.add(m); failed++; if (failed < 60) console.log("FAIL", m); } };

async function tab({ w = 390, h = 844, at = OPEN, ...rest } = {}) {
  const phone = w < 700;
  const context = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: phone, ...(engine === "chromium" ? { isMobile: phone } : {}), locale: "en-US", ...rest });
  const page = await context.newPage();
  if (at) await page.clock.setFixedTime(new Date(at));
  page.on("console", (m) => m.type() === "error" && fail(`${page.url()} console: ${m.text()}`));
  page.on("pageerror", (e) => fail(`${page.url()} error: ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && !r.url().endsWith("/no-such-page") && fail(`${r.status()} ${r.url()}`));
  await context.route((u) => u.origin !== new URL(base).origin, (r) => { fail(`${page.url()} asked ${r.request().url()}`); return r.abort(); });
  return page;
}

/** What is wrong with the page as it stands: runs in the browser. */
const look = (big) => {
  const out = [];
  const W = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > W || innerWidth > W + 20) out.push(`sideways ${document.documentElement.scrollWidth} > ${W}`);
  const shown = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden" && !e.closest("svg");
  const text = (e) => e.textContent.trim().slice(0, 40);
  for (const e of document.querySelectorAll("body *")) {
    if (!shown(e) || /SCRIPT|STYLE/.test(e.tagName)) continue;
    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    if (!own) continue;
    const s = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    if (e.closest(".letters")) continue; // the logo: its picture covers these words
    if (e.closest(".names") && r.top >= e.closest(".names").getBoundingClientRect().bottom - 1) continue; // whole names that wrap out of sight on purpose
    if (e.closest(".names") && r.right > e.closest(".names").getBoundingClientRect().right + 1) out.push(`language cut "${text(e)}"`);
    if (parseFloat(s.fontSize) < 17.9) out.push(`small ${s.fontSize} "${text(e)}"`);
    if (r.left < -1 || r.right > W + 1) out.push(`off screen "${text(e)}"`);
    if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && s.display !== "inline") out.push(`clipped "${text(e)}"`);
    if (!big) for (const n of e.childNodes) if (n.nodeType === 3) for (const m of n.data.matchAll(/[^\s\-/]+/g)) { // a word cut in two
      const range = document.createRange();
      range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
      const tops = [...range.getClientRects()].map((x) => x.top);
      if (tops.length > 1 && Math.max(...tops) - Math.min(...tops) > 8) out.push(`broken word "${m[0]}"`);
    }
    const box = e.closest(".press, .plate, .strip, .days div");
    if (box && box !== e) {
      const b = box.getBoundingClientRect();
      if (r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 2 || r.bottom > b.bottom + 2) out.push(`spills "${text(e)}"`);
    }
  }
  for (const e of document.querySelectorAll("a, button, summary, input, textarea")) {
    if (shown(e) && e.type !== "hidden" && e.getBoundingClientRect().height < 55.5) out.push(`short ${Math.round(e.getBoundingClientRect().height)} "${text(e)}"`);
    if (e.tagName === "A" && !e.getAttribute("href")) out.push(`no address "${text(e)}"`);
  }
  if (/\{\w+\}|undefined|\bnull\b|NaN/.test(document.body.innerText + document.title)) out.push("a hole in the words");
  // the very end of the page clears the bottom bar
  const bar = document.querySelector(".bar");
  const last = [...document.querySelectorAll("main .plate")].pop();
  if (bar && last && shown(bar) && document.documentElement.scrollHeight - (last.getBoundingClientRect().bottom + scrollY) < bar.offsetHeight) out.push("the last sign lies under the bar");
  return [...new Set(out)];
};

async function visit(page, address) {
  await page.goto(base + address, { waitUntil: "load" });
  opened++;
}

/** Every page in every language at one width. */
async function every(w, h, list = langs) {
  const page = await tab({ w, h });
  const links = new Set();
  const pictures = new Set();
  for (const lang of list) for (const p of ["", "products", "contact", ...foods.map((f) => `products/${f}`)]) {
    const address = site(lang, p);
    await visit(page, address);
    const got = await page.evaluate(() => ({
      lang: document.documentElement.lang, line: document.getElementById("line")?.textContent, h1: document.querySelectorAll("h1").length, title: document.title,
      links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")), pictures: [...document.images].flatMap((i) => [i.getAttribute("src"), ...(i.srcset ? i.srcset.split(", ").map((s) => s.split(" ")[0]) : [])]),
      today: document.querySelector(".days .today dd")?.textContent, text: document.body.innerText,
    }));
    if (got.lang !== lang) fail(`${address} says it is ${got.lang}`);
    if (got.h1 !== 1) fail(`${address} has ${got.h1} h1`);
    if (!got.today) fail(`${address} hours have no today`);
    if (p === "" && !got.line.startsWith(words.strings.open_now[lang].split("{")[0])) fail(`${address} sign: ${got.line}`);
    for (const key of ["call", "directions", "hours", "ebt"]) if (!got.text.includes(words.strings[key][lang])) fail(`${address} has no "${key}"`);
    if (p.startsWith("products/") && !got.text.includes(words.foods[p.slice(9)][lang] ?? words.foods[p.slice(9)].en)) fail(`${address} does not name the food`);
    got.links.forEach((l) => links.add(l.startsWith("#") ? address + l : l));
    got.pictures.forEach((s) => pictures.add(s));
    for (const m of await page.evaluate(look)) fail(`${w} ${address} ${m}`);
    if (!p.startsWith("products/") && w < 700) {
      await page.click("summary"); // the eleven languages, open
      for (const m of await page.evaluate(look)) fail(`${w} ${address} languages open: ${m}`);
      if ((await page.locator(".pick .langs a").count()) !== 11) fail(`${address} not eleven languages`);
    }
  }
  // links and pictures, each once
  const outside = [...links].filter((l) => !l.startsWith("/"));
  for (const l of outside) if (!/^(tel:\+18019153680|https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=1324\+Burton)/.test(l)) fail(`strange link ${l}`);
  const ids = new Map();
  for (const l of [...links].filter((x) => x.startsWith("/"))) {
    const [to, id] = l.split("#");
    if (!ids.has(to)) { const r = await page.request.get(base + to); if (!r.ok()) fail(`broken link ${l}`); ids.set(to, await r.text()); }
    if (id && !ids.get(to).includes(`id="${id}"`)) fail(`no such spot ${l}`);
  }
  for (const s of pictures) if (!(await page.request.get(base + s)).ok()) fail(`broken picture ${s}`);
  console.log(`${w}: ${links.size} links, ${pictures.size} pictures checked`);
  await page.context().close();
}

/** Home, foods, contact and three foods at the other widths, and with text at 200 percent. */
async function sizes(w, h, big) {
  const page = await tab({ w, h, reducedMotion: big ? "reduce" : "no-preference" });
  for (const lang of langs) for (const p of ["", "products", "contact", "products/cassava-leaves", "products/cooking-oil", "products/juice"]) {
    await visit(page, site(lang, p));
    if (big) await page.addStyleTag({ content: "html{font-size:225%!important}" });
    for (const m of await page.evaluate(look, big)) fail(`${w}${big ? " at 200%" : ""} ${site(lang, p)} ${m}`);
  }
  await page.context().close();
}

/** The first screen on a short phone and on a laptop: the first foods show whole, names too, whatever the sign says. */
async function first() {
  for (const [w, h, count] of [[360, 640, 2], [1440, 810, 3], [1280, 720, 3]]) for (const at of [OPEN, "2026-12-29T13:00:00Z", "2026-12-30T03:00:00Z"]) { // open, closed in the morning, closed at night
    const page = await tab({ w, h, at });
    for (const lang of langs) {
      await visit(page, site(lang));
      await page.evaluate(() => document.fonts.ready);
      const room = await page.evaluate((n) => { const bar = document.querySelector(".bar"); return (bar.offsetHeight ? bar.getBoundingClientRect().top : innerHeight) - Math.max(...[...document.querySelectorAll(".laid .food")].slice(0, n).map((f) => f.getBoundingClientRect().bottom)); }, count);
      if (room < 6) fail(`${w}x${h} ${at} ${lang}: the first names miss the first screen by ${Math.round(6 - room)}`);
      for (const m of await page.evaluate(look)) fail(`${w}x${h} ${at} ${site(lang)} ${m}`);
    }
    await page.context().close();
  }
}

/** The sign at the times that go wrong, in every language, and on special days. */
async function sign() {
  const cases = [
    ["Monday 9:29", "2027-01-04T14:29:00Z", "closed_today", "9:30"], ["Monday 9:30", "2027-01-04T14:30:00Z", "open_now", "9:00"],
    ["Saturday 9:45", "2027-01-09T14:45:00Z", "closed_today", "10:00"], ["Sunday 20:59", "2027-01-11T01:59:00Z", "open_now", "9:00"],
    ["Sunday 21:00", "2027-01-11T02:00:00Z", "closed_tomorrow", "9:30"], ["Friday 22:00", "2027-01-09T03:00:00Z", "closed_tomorrow", "10:00"],
  ];
  for (const [name, at, key, time] of cases) {
    const page = await tab({ at });
    for (const lang of langs) {
      await visit(page, site(lang));
      const s = await page.evaluate(() => ({ line: document.getElementById("line").textContent, open: document.getElementById("state").classList.contains("open"), sun: getComputedStyle(document.querySelector(".sun")).display, moon: getComputedStyle(document.querySelector(".moon")).display }));
      const [a, z] = words.strings[key][lang].split("{time}");
      const open = key === "open_now";
      if (!s.line.startsWith(a) || !s.line.endsWith(z) || s.open !== open || (s.sun !== "none") !== open || (s.moon !== "none") === open) fail(`${name} ${lang}: ${JSON.stringify(s)}`);
      if (lang === "en") { console.log(`  ${name}: ${s.line}`); if (!s.line.includes(time)) fail(`${name}: ${s.line}`); }
      for (const m of await page.evaluate(look)) fail(`${name} ${lang} ${m}`);
    }
    await page.context().close();
  }
  // Special days are empty in the code, so the test puts two into the page on its way to the browser
  const special = { "2027-01-04": "closed", "2027-01-05": { opens: "09:30", closes: "21:00" }, "2027-01-06": "closed" };
  for (const [name, at, want] of [["a closed Monday, 12:00", "2027-01-04T17:00:00Z", "Closed. Opens 9:30 am tomorrow"], ["the night before a closed Wednesday", "2027-01-06T03:00:00Z", "Closed. Opens 9:30 am on Thursday"]]) {
    const page = await tab({ at });
    await page.route(base + "/", async (r) => { const res = await r.fetch(); const body = await res.text(); if (!body.includes('"special":{}')) fail("cannot put special days in"); r.fulfill({ response: res, body: body.replace('"special":{}', `"special":${JSON.stringify(special)}`) }); });
    await visit(page, "/");
    const line = (await page.textContent("#line")).replaceAll("\u00a0", " ");
    const rows = await page.evaluate(() => [...document.querySelectorAll("#days > div")].slice(0, 3).map((d) => d.innerText.replace(/\s+/g, " ")));
    console.log(`  ${name}: ${line} | ${rows.join(" | ")}`);
    if (line !== want) fail(`${name}: ${line}`);
    await page.context().close();
  }
}

/** What people do: find, tap, go back, change language, write. */
async function use() {
  const page = await tab();
  await visit(page, "/");
  for (const [q, id] of [["pondu", "cassava-leaves"], ["sombe", "cassava-leaves"], ["ISOMBE", "cassava-leaves"], ["isombee", "cassava-leaves"], ["matoke", "green-bananas"], ["ulezi", "millet-flour"], ["sazon", "sazon"], ["loso", "rice"], ["mawese", "palm-oil"], ["enŋaano", "wheat-flour"], ["Eŋŋaano", "wheat-flour"], ["samaki", null], ["zzzzqq", null]]) {
    await page.fill("#q", q);
    const got = await page.evaluate(() => document.querySelector(".hits a.row")?.getAttribute("href") ?? null);
    if (id ? got !== `/products/${id}` : got) fail(`"${q}" finds ${got}`);
    if (!id && !(await page.isVisible(".hits a.call"))) fail(`"${q}" offers no call`);
  }
  // every food by every one of its names, with the first hits on screen
  for (const [id, by] of Object.entries(words.foods)) for (const name of new Set(Object.values(by))) {
    await page.fill("#q", name);
    if (!(await page.evaluate(() => [...document.querySelectorAll(".hits a.row")].map((a) => a.getAttribute("href")))).includes(`/products/${id}`)) fail(`"${name}" does not find ${id}`);
  }
  await page.goto(base + "/products");
  const listed = await page.evaluate(() => new Set([...document.querySelectorAll("a.food[id]")].map((a) => a.id)).size);
  if (listed !== foods.length) fail(`all foods lists ${listed}`);
  await page.click("a#goat"); await page.waitForURL("**/products/goat");
  await page.click("[data-back]"); await page.waitForURL("**/products");
  await page.waitForTimeout(400);
  if (!(await page.evaluate(() => { const r = document.getElementById("goat").getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }))) fail("Back does not return to the same spot");
  // language: chosen once, kept at the front door, and the way back stays in it
  await page.goto(base + "/products/goat");
  await page.click("summary"); await page.click('.pick a[data-language="rn"]'); await page.waitForURL("**/rn/products/goat");
  await page.click("[data-back]"); await page.waitForURL("**/rn#goat");
  await page.goto("about:blank"); await page.goto(base + "/"); await page.waitForURL("**/rn");
  await page.click("summary"); await page.click('.pick a[data-language="en"]'); await page.waitForURL(base + "/");
  await page.goto("about:blank"); await page.goto(base + "/"); await page.waitForTimeout(300);
  if (page.url() !== base + "/") fail("English does not stay English");
  await page.context().close();
  const french = await tab({ locale: "fr-CA" });
  await french.goto(base + "/"); await french.waitForURL("**/fr"); await french.context().close();

  // the form: the request is caught here and never leaves
  for (const ok of [true, false]) {
    const p = await tab();
    let sent = null;
    await p.context().route("https://formspree.io/**", (r) => { sent = r.request().postDataJSON(); return r.fulfill({ status: ok ? 200 : 500, headers: { "access-control-allow-origin": "*" }, json: {} }); });
    await visit(p, "/sw/contact");
    await p.fill("#name", "Test"); await p.fill("#email", "test@example.com"); await p.fill("#message", "Test");
    if (!ok) p.removeAllListeners("response"), p.removeAllListeners("console");
    await p.click("form.write button"); await p.waitForSelector(ok ? ".sent" : ".wrong");
    if (sent?._subject !== "Safari Supermarket website: new message" || sent.message !== "Test") fail(`form sends ${JSON.stringify(sent)}`);
    if (!(await p.innerText("main")).includes(words.strings[ok ? "sent" : "error_send"].sw)) fail("form does not say what happened");
    await p.context().close();
  }

  const missing = await tab();
  missing.removeAllListeners("console");
  await visit(missing, "/no-such-page");
  if (!(await missing.innerText("main")).includes("This page is not here")) fail("no page for a wrong address");
  for (const m of await missing.evaluate(look)) fail(`missing page ${m}`);
  await missing.context().close();
}

/** Without JavaScript, and by keyboard alone. */
async function plain() {
  const off = await tab({ javaScriptEnabled: false, at: null });
  await visit(off, "/rw");
  if (!(await off.innerText("#line")).startsWith(words.strings.open_daily.rw.split("{")[0])) fail("no script: the sign says nothing");
  await off.click("a#beans"); await off.waitForURL("**/rw/products/beans");
  await off.click("[data-back]"); await off.waitForURL("**/rw#beans");
  await off.click("summary"); await off.click('.pick a[data-language="fr"]'); await off.waitForURL("**/fr");
  await off.fill("#q", "pondu"); await off.click(".find button"); await off.waitForURL("**/fr/products?q=pondu");
  await off.context().close();

  const page = await tab({ w: 1440, h: 900, reducedMotion: "reduce" });
  await visit(page, "/");
  const stops = [];
  for (let i = 0; i < 70; i++) {
    await page.keyboard.press(engine === "webkit" ? "Alt+Tab" : "Tab"); // Safari steps over links without Option
    await page.waitForFunction(() => { const r = document.activeElement.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }, null, { timeout: 1000 }).catch(() => {});
    const s = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const r = e.getBoundingClientRect(); return { name: (e.getAttribute("aria-label") || e.innerText || e.id).trim().slice(0, 24), seen: r.bottom > 0 && r.top < innerHeight && r.width > 0, ring: getComputedStyle(e).outlineStyle !== "none" }; });
    if (!s) break;
    if (!s.seen || !s.ring) fail(`keyboard: ${JSON.stringify(s)}`);
    stops.push(s.name);
  }
  console.log(`  keyboard: ${stops.length} stops on the home page, ${stops.slice(0, 4).join(", ")} … ${stops.slice(-3).join(", ")}`);
  if (await page.evaluate(() => document.getAnimations().length)) fail("something moves under reduced motion");
  await page.focus("a#beans"); await page.keyboard.press("Enter"); await page.waitForURL("**/products/beans");
  await page.context().close();
}

const half = Math.ceil(langs.length / 2);
const parts = {
  phone: () => Promise.all([every(390, 844, langs.slice(0, half)), every(390, 844, langs.slice(half))]),
  desk: () => Promise.all([every(1440, 900, langs.slice(0, half)), every(1440, 900, langs.slice(half))]),
  sizes: () => Promise.all([sizes(360, 740), sizes(768, 1024), sizes(390, 844, true)]),
  first, sign, use, plain,
};
for (const name of only ? only.split(",") : Object.keys(parts)) {
  const from = Date.now();
  await parts[name]();
  console.log(`${name}: ${Math.round((Date.now() - from) / 1000)} s`);
}
console.log(failed ? `${failed} FAILED` : "all passed", `(${opened} page views, ${engine})`);
await browser.close();
process.exit(failed ? 1 : 0);
