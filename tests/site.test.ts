import assert from "node:assert/strict";
import { test } from "node:test";
import { storeState } from "../lib/clock.ts";
import { findFoods, foods } from "../lib/foods.ts";
import { site } from "../lib/site.ts";

// The page runs this function from its own source text, so test that copy.
const inPage = new Function(`return (${storeState.toString()})`)() as typeof storeState;
const run: typeof storeState = (...a) => {
  const s = inPage(...a);
  return { ...s, line: s.line.replace(/\u00a0/g, " ") };
};
const at = (iso: string) => run(Date.parse(iso), site.hours, site.timeZone);

test("open and closed at the minute, each day", () => {
  // Winter, Detroit is UTC-5. 2026-12-28 is a Monday.
  for (let d = 0; d < 7; d++) {
    const saturday = d === 5;
    const day = Date.UTC(2026, 11, 28 + d, 5);
    const min = (m: number) => run(day + m * 60_000, site.hours, site.timeZone);
    const opens = saturday ? 600 : 570;
    assert.equal(min(opens - 1).line, `Closed. Opens ${saturday ? "10:00" : "9:30"} am today`);
    assert.equal(min(opens).line, "Open now, until 9:00 pm");
    assert.equal(min(1259).open, true);
    assert.equal(min(1260).open, false);
    assert.equal(min(1260).line, `Closed. Opens ${d === 4 ? "10:00" : "9:30"} am tomorrow`);
    assert.equal(min(0).line, `Closed. Opens ${saturday ? "10:00" : "9:30"} am today`);
  }
});

test("clock changes", () => {
  assert.equal(at("2026-03-07T14:59:00Z").open, false); // Saturday, still UTC-5
  assert.equal(at("2026-03-07T15:00:00Z").open, true);
  assert.equal(at("2026-03-08T13:29:00Z").open, false); // Sunday, now UTC-4
  assert.equal(at("2026-03-08T13:30:00Z").open, true);
  assert.equal(at("2026-11-01T14:29:00Z").open, false); // Sunday, back to UTC-5
  assert.equal(at("2026-11-01T14:30:00Z").open, true);
});

test("the sky follows the day", () => {
  assert.equal(at("2026-12-28T15:00:00Z").phase, "morning");
  assert.equal(at("2026-12-28T20:00:00Z").phase, "midday");
  assert.equal(at("2026-12-29T01:30:00Z").phase, "dusk");
  assert.equal(at("2026-12-29T03:00:00Z").phase, "night");
});

const first = (q: string) => findFoods(q)[0]?.id;

test("one food, many names", () => {
  for (const q of ["pondu", "sombe", "isombe", "ISOMBE", " Isombé ", "kisamvu", "saka-saka", "cassava leaves", "isonbe"]) {
    assert.equal(first(q), "cassava-leaves", q);
  }
  for (const q of ["igitoki", "matoke", "Matooke", "green banana"]) assert.equal(first(q), "green-bananas", q);
  assert.equal(first("sazon"), "sazon");
  assert.equal(first("ulezi"), "millet-flour");
  assert.equal(first("casava flour"), "cassava-flour");
});

test("no match, and nothing typed", () => {
  assert.deepEqual(findFoods("bicycle"), []);
  assert.deepEqual(findFoods("  "), []);
  assert.deepEqual(findFoods("?!"), []);
});

test("every food is findable by every name, and ids are unique", () => {
  for (const f of foods) for (const n of [f.en, ...(f.names ?? []).map((x) => x.name)]) assert.ok(findFoods(n).includes(f), n);
  assert.equal(new Set(foods.map((f) => f.id)).size, foods.length);
});
