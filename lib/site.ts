// Single source of truth for store facts. Edit here, every page updates.
// What is on the shelves lives in lib/foods.ts.
export const site = {
  name: "Safari Supermarket",
  legalName: "Safari Supermarket LLC",
  description:
    "Family-run African and international grocery at 1324 Burton St SE, Grand Rapids, MI. Cassava leaves, green bananas, flours, beans, palm oil and everyday staples. EBT/SNAP accepted in the store.",
  url: "https://safarism.com",
  address: {
    street: "1324 Burton St SE",
    city: "Grand Rapids",
    state: "MI",
    zip: "49507",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Safari+Supermarket+1324+Burton+St+SE+Grand+Rapids+MI+49507",
  // US Census geocoder, 2026-12-21, for the map pin in the structured data.
  geo: { lat: 42.927107, lng: -85.635386 },
  // By address, not by name: the named place card shows a star rating.
  mapEmbedUrl:
    "https://www.google.com/maps?q=1324+Burton+St+SE,+Grand+Rapids,+MI+49507&output=embed",
  phone: "801-915-3680",
  phoneHref: "tel:+18019153680",
  timeZone: "America/Detroit",
  // 24-hour store time. The open/closed line, the sky, the hours tables and the schema.org data all read this.
  hours: [
    { days: "Monday to Friday", weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "21:00" },
    { days: "Saturday", weekdays: ["Saturday"], opens: "10:00", closes: "21:00" },
    { days: "Sunday", weekdays: ["Sunday"], opens: "09:30", closes: "21:00" },
  ],
  // Formspree endpoint, shared on purpose. Submissions carry _subject
  // "Safari Supermarket website" so they stand out in the inbox.
  formspreeEndpoint: "https://formspree.io/f/xpqovwre",
};

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
