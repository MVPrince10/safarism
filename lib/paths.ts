import { foods, type Food } from "./foods";
import { languages, type Lang } from "./words";

export type Props = { params: Promise<{ path?: string[] }> };

/** Every page's address without its language: "", "products", "products/cassava-leaves", "contact". */
export const pages = ["", "products", ...foods.map((f) => `products/${f.id}`), "contact"];

/** Which language and which page an address means. Only addresses from allPaths() ever get here. */
export function readPath(path: string[] = []): { lang: Lang; page: string; food?: Food } {
  const other = languages.find((l) => l.code === path[0] && l.code !== "en");
  const page = path.slice(other ? 1 : 0).join("/");
  return { lang: other?.code ?? "en", page, food: foods.find((f) => page === `products/${f.id}`) };
}

export const allPaths = () =>
  languages.flatMap(({ code }) => pages.map((page) => ({ path: [code === "en" ? "" : code, ...page.split("/")].filter(Boolean) })));
