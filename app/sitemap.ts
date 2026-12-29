import type { MetadataRoute } from "next";
import { pages } from "@/lib/paths";
import { site } from "@/lib/site";
import { href, languages } from "@/lib/words";

// Each page names its other languages in its own head, so the list here stays plain.
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    languages.map((l) => ({
      url: site.url + href(l.code, page).replace(/^\/$/, ""),
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : page === "products" ? 0.9 : page === "contact" ? 0.8 : 0.6,
    })),
  );
}
