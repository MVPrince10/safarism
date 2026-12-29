import type { Metadata, Viewport } from "next";
import { IconSheet } from "@/components/icons";
import { Call, Directions } from "@/components/links";
import StoreSchema from "@/components/store-schema";
import { andika } from "@/lib/font";
import { readPath, type Props } from "@/lib/paths";
import { site } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(site.url) };
export const viewport: Viewport = { themeColor: "#41706a" };

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = readPath((await params).path);
  return (
    <html lang={lang} className={andika.className}>
      <head>
        {/* A tapped food lifts up into its own page. In the page itself, because the browser decides before the stylesheet is in. */}
        <style>{"@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}"}</style>
      </head>
      <body>
        <IconSheet />
        <StoreSchema />
        {children}
        <div className="bar"><Call lang={lang} /><Directions lang={lang} /></div>
      </body>
    </html>
  );
}
