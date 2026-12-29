import type { Hours, SpecialHours } from "./clock";

// Single source of truth for store facts. Edit here, every page updates.
// What is on the shelves lives in lib/foods.ts; every word on the page in lib/words.json.
export const site = {
  name: "Safari Supermarket",
  legalName: "Safari Supermarket LLC",
  url: "https://safarism.com",
  address: {
    street: "1324 Burton St SE",
    city: "Grand Rapids",
    state: "MI",
    zip: "49507",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1324+Burton+St+SE+Grand+Rapids+MI+49507",
  // US Census geocoder, 2026-12-21, for the map pin in the structured data.
  geo: { lat: 42.927107, lng: -85.635386 },
  phone: "801-915-3680",
  phoneHref: "tel:+18019153680",
  timeZone: "America/Detroit",
  // Formspree endpoint, shared on purpose. Submissions carry _subject
  // "Safari Supermarket website" so they stand out in the inbox.
  formspreeEndpoint: "https://formspree.io/f/xpqovwre",
};

// 24-hour store time. The open sign, the hours tables and the schema.org data all read this.
export const hours: Hours = [
  { weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "21:00" },
  { weekdays: ["Saturday"], opens: "10:00", closes: "21:00" },
  { weekdays: ["Sunday"], opens: "09:30", closes: "21:00" },
];

// SPECIAL DAYS. One line for each date when the hours are different, for example:
//   "2027-07-04": "closed",
//   "2027-12-24": { opens: "09:30", closes: "15:00" },
// The sign, the hours tables and the schema.org data change by themselves on that day.
export const specialHours: SpecialHours = {};

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
