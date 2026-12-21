import type { Metadata } from "next";
import { site, addressLine } from "@/lib/site";

export const metadata: Metadata = {
  title: "What we carry",
  description:
    "African and international groceries in Grand Rapids, MI: cassava and corn flour, fufu, isombe, red palm oil, akabanga, jasmine rice, beans, goat meat, mandazi, sambusa and more.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-20">
      <div className="max-w-2xl">
        <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-rust">
          What we carry
        </p>
        <h1 className="mt-4 font-display font-semibold text-forest text-[2.4rem] sm:text-[3rem] leading-[1.06]">
          African and international groceries in {site.address.city}.
        </h1>
        <p className="mt-5 text-lg text-ink-soft leading-relaxed max-w-[52ch]">
          These are the foods people ask us for most. Stock changes week to
          week, so call{" "}
          <a href={site.phoneHref} className="text-forest font-medium underline underline-offset-4 decoration-1 tabular-nums">
            {site.phone}
          </a>{" "}
          and we&apos;ll check the shelf for you.
        </p>
      </div>

      <div className="mt-12 sm:mt-16 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {site.carry.map((c) => (
          <section key={c.name} className="border-t border-line pt-6">
            <h2 className="font-display font-semibold text-forest text-[1.2rem] leading-snug">{c.name}</h2>
            <ul className="mt-3 space-y-1.5 text-ink-soft">
              {c.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-16 border-t border-line pt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <p className="font-display font-semibold text-forest text-[1.35rem] sm:text-[1.6rem] max-w-[28ch] leading-snug">
          {addressLine}. EBT/SNAP accepted.
        </p>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block self-start rounded-[3px] bg-forest text-cream px-6 py-3 text-[15px] font-semibold hover:bg-forest-deep transition-colors"
        >
          Get directions
        </a>
      </div>
    </div>
  );
}
