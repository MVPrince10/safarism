import type { Metadata, Viewport } from "next";
import { Bowlby_One, Source_Sans_3 } from "next/font/google";
import Footer from "@/components/footer";
import { Sky } from "@/components/store-clock";
import StoreSchema from "@/components/store-schema";
import { storeState } from "@/lib/clock";
import { site } from "@/lib/site";
import "./globals.css";

// Bowlby One: heavy, a little uneven, like letters cut from card or painted on a shop front.
const bowlby = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--font-bowlby", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${site.name} | African and international groceries in Grand Rapids, MI`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
  // Icons and the link preview come from the static files in app/ (see AGENTS.md).
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#1f3a18" };

// The pages are prebuilt, so the store's state is worked out in the browser: the
// sky before the first paint, the open line as soon as the page has been read.
const early = `window.__store=(${storeState.toString()})(Date.now(),${JSON.stringify(site.hours)},${JSON.stringify(site.timeZone)});
(function(s,e){e.dataset.phase=s.phase;e.style.setProperty("--p",s.progress);e.style.setProperty("--h",4*s.progress*(1-s.progress))})(window.__store,document.documentElement)`;
const late = `document.querySelectorAll("[data-status]").forEach(function(e){e.textContent=window.__store.line})`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bowlby.variable} ${sourceSans.variable}`} suppressHydrationWarning>
      <body className="bg-cream font-sans text-lg leading-relaxed text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: early }} />
        <Sky />
        <StoreSchema />
        <main>{children}</main>
        <Footer />
        <script dangerouslySetInnerHTML={{ __html: late }} />
      </body>
    </html>
  );
}
