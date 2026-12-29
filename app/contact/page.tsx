import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import Scene from "@/components/scene";
import { StoreStatus } from "@/components/store-clock";
import { site, addressLine } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or write to ${site.name}, ${addressLine}. Ask what is in stock, check the hours and get directions.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Scene>
        <h1 className="mt-10 max-w-[14ch] font-display text-[2.6rem] leading-[1] sm:mt-14 sm:text-[4.4rem]">Ask what is in today</h1>
        <p className="mt-4 text-xl leading-snug font-semibold"><StoreStatus /></p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={site.phoneHref} className="btn paper tabular-nums">Call {site.phone}</a>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun btn-sky paper">Directions</a>
        </div>
      </Scene>
      <div className="mx-auto grid max-w-7xl gap-x-20 gap-y-16 px-5 pt-10 sm:px-8 md:grid-cols-2">
        <section>
          <h2 className="font-display text-[1.9rem] leading-[1.05] text-forest sm:text-[2.6rem]">Write to us</h2>
          <p className="mt-3 mb-7 max-w-[44ch]">For something you need today, call. For anything else, leave a note and we&apos;ll write back.</p>
          <ContactForm />
        </section>
        <section>
          <h2 className="font-display text-[1.9rem] leading-[1.05] text-forest sm:text-[2.6rem]">Find us</h2>
          <p className="mt-3 mb-7">{addressLine}</p>
          <div className="paper relative h-[430px] overflow-hidden bg-leaf">
            <p className="absolute inset-0 grid place-items-center text-center font-display text-2xl leading-tight">{site.address.street}<br />{site.address.city}</p>
            <iframe
            title={`Map: ${site.name}, ${site.address.street}`}
            src={site.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full"
            />
          </div>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun paper mt-5">Directions</a>
        </section>
      </div>
    </>
  );
}
