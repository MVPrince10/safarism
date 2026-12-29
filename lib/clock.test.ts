// npm test
import assert from "node:assert/strict";
import test from "node:test";
import { storeState, type SpecialHours } from "./clock.ts";
import { hours, site } from "./site.ts";

const at = (iso: string, special: SpecialHours = {}) => {
  const s = storeState(Date.parse(iso), hours, special, site.timeZone);
  return { open: s.open, next: s.next, today: s.days[0], opens: s.days[Math.max(s.next, 0)].opens };
};

test("the sign on an ordinary week (store time is UTC-5 in winter, UTC-4 in summer)", () => {
  assert.partialDeepStrictEqual(at("2027-01-04T09:29:00-05:00"), { open: false, next: 0, opens: "09:30" }); // Monday
  assert.equal(at("2027-01-04T09:30:00-05:00").open, true);
  assert.partialDeepStrictEqual(at("2027-01-09T09:45:00-05:00"), { open: false, next: 0, opens: "10:00" }); // Saturday
  assert.equal(at("2027-01-10T20:59:00-05:00").open, true); // Sunday
  assert.partialDeepStrictEqual(at("2027-01-10T21:00:00-05:00"), { open: false, next: 1, opens: "09:30" });
  assert.partialDeepStrictEqual(at("2027-01-08T23:00:00-05:00"), { next: 1, opens: "10:00" }); // Friday night, Saturday opens later
  assert.equal(at("2027-07-05T09:30:00-04:00").open, true);
  assert.equal(at("2027-07-05T00:00:00-04:00").today.date, "2027-07-05");
});

test("the sign on special days", () => {
  const special: SpecialHours = { "2027-01-04": "closed", "2027-01-05": "closed", "2027-01-06": { opens: "11:00", closes: "15:00" } };
  assert.partialDeepStrictEqual(at("2027-01-03T22:00:00-05:00", special), { open: false, next: 3, opens: "11:00" });
  assert.partialDeepStrictEqual(at("2027-01-04T12:00:00-05:00", special), { open: false, next: 2, today: { special: true, opens: "" } });
  assert.equal(at("2027-01-06T10:59:00-05:00", special).open, false);
  assert.equal(at("2027-01-06T14:59:00-05:00", special).open, true);
  assert.partialDeepStrictEqual(at("2027-01-06T15:00:00-05:00", special), { open: false, next: 1, opens: "09:30" });
});
