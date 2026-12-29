import type { Metadata } from "next";
import { IconSheet, Icon } from "@/components/icons";
import { ShopSign, Languages } from "@/components/header";
import { Call, Directions } from "@/components/links";
import { andika } from "@/lib/font";
import { site } from "@/lib/site";
import { href, t } from "@/lib/words";
import "./globals.css";

export const metadata: Metadata = { metadataBase: new URL(site.url), title: `${t("en", "missing_title")} | ${site.name}` };

/** An old or mistyped address: one page for all languages, so every language is a way out. */
export default function NotFound() {
  return (
    <html lang="en" className={andika.className}>
      <body>
        <IconSheet />
        <header className="stall"><div className="wrap top brief"><ShopSign lang="en" /></div></header>
        <main className="front"><div className="wrap">
          <section className="plate missing">
            <h1>{t("en", "missing_head")}</h1>
            <p className="note">{t("en", "missing_text")}</p>
            <a className="press way" href={href("en", "products")}><Icon name="foods" /><span>{t("en", "all_foods")}</span></a>
            <Languages lang="en" path="" all />
          </section>
        </div></main>
        <div className="bar"><Call lang="en" /><Directions lang="en" /></div>
      </body>
    </html>
  );
}
