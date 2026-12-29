import type { Metadata } from "next";
import ContactPage from "@/components/contact-page";
import FoodPage from "@/components/food-page";
import HomePage from "@/components/home-page";
import ProductsPage from "@/components/products-page";
import { called, noteOf } from "@/lib/foods";
import { allPaths, readPath, type Props } from "@/lib/paths";
import { addressLine, site } from "@/lib/site";
import { href, languages, t, type Lang } from "@/lib/words";

// One file for every address, because the language comes first in it and English has none:
// /, /products, /products/<food>, /contact, and the same under /fr, /rw and the others.
export const dynamicParams = false;
export const generateStaticParams = allPaths;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, page, food } = readPath((await params).path);
  const store = site.name;
  let title = `${store}: ${t(lang, "title_home")}`;
  let description = t(lang, "desc_home");
  if (page === "products") [title, description] = [`${t(lang, "all_foods")} | ${store}`, t(lang, "desc_find")];
  if (page === "contact") [title, description] = [`${t(lang, "contact")} | ${store}`, t(lang, "desc_contact", { store, address: addressLine })];
  if (food) {
    const { name, others } = called(food, lang);
    const names = others.slice(0, 3).map((n) => n.name);
    title = `${name}${names.length ? ` (${names.join(", ")})` : ""} | ${store}, ${site.address.city}`;
    description = [[name, ...others.map((n) => n.name)].join(", "), noteOf(food, lang), t(lang, "desc_contact", { store, address: addressLine })].filter(Boolean).join(". ").replace(/\.\. /g, ". ");
  }
  const to = (l: Lang) => href(l, page);
  return {
    title,
    description,
    alternates: { canonical: to(lang), languages: { ...Object.fromEntries(languages.map((l) => [l.code, to(l.code)])), "x-default": to("en") } },
    openGraph: { title, description, url: to(lang), siteName: store, type: "website", images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: store }] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Page({ params }: Props) {
  const { lang, page, food } = readPath((await params).path);
  if (food) return <FoodPage lang={lang} food={food} />;
  if (page === "products") return <ProductsPage lang={lang} />;
  if (page === "contact") return <ContactPage lang={lang} />;
  return <HomePage lang={lang} />;
}
