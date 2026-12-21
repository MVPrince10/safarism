import { site } from "@/lib/site";

/** schema.org GroceryStore for search engines and maps. Every fact comes from lib/site.ts. */
export default function StoreSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": `${site.url}/#store`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: "+1-" + site.phone,
    email: site.email,
    image: [`${site.url}/photos/store-1.jpg`, `${site.url}/photos/store-2.jpg`, `${site.url}/photos/store-3.jpg`],
    logo: `${site.url}/brand/mark.png`,
    priceRange: "$",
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
    areaServed: { "@type": "City", name: "Grand Rapids" },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDays,
      opens: h.opens,
      closes: h.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "What we carry",
      url: `${site.url}/products`,
      itemListElement: site.carry.map((c) => ({ "@type": "OfferCatalog", name: c.name })),
    },
  };
  // "<" is escaped so no item name can close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
