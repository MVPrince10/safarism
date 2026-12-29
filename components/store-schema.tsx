import { aisles } from "@/lib/foods";
import { hours, site, specialHours } from "@/lib/site";
import { t } from "@/lib/words";

/** schema.org GroceryStore for search engines and maps. Every fact comes from lib/site.ts. */
export default function StoreSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": `${site.url}/#store`,
    name: site.name,
    legalName: site.legalName,
    description: t("en", "desc_home"),
    url: site.url,
    telephone: "+1-" + site.phone,
    image: [`${site.url}/photos/store-1.jpg`],
    logo: `${site.url}/brand/mark.png`,
    paymentAccepted: "Cash, Credit Card, Debit Card, EBT, SNAP",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    areaServed: { "@type": "City", name: site.address.city },
    openingHoursSpecification: hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.weekdays, opens: h.opens, closes: h.closes })),
    // A day marked closed is written the way Google asks for it: open and close both at midnight
    specialOpeningHoursSpecification: Object.entries(specialHours).map(([date, h]) => ({
      "@type": "OpeningHoursSpecification",
      validFrom: date,
      validThrough: date,
      opens: h === "closed" ? "00:00" : h.opens,
      closes: h === "closed" ? "00:00" : h.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t("en", "we_carry"),
      url: `${site.url}/products`,
      itemListElement: aisles.map((a) => ({ "@type": "OfferCatalog", name: t("en", `aisle_${a}`) })),
    },
  };
  // "<" is escaped so no item name can close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
