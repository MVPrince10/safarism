import Link from "next/link";
import { site } from "@/lib/site";
import Edge from "./edge";
import Hours from "./hours";
import { StoreStatus } from "./store-clock";

/** The last hill on every page: hours, address, phone. */
export default function Footer() {
  return (
    <footer id="visit" className="relative mt-40 bg-forest-deep text-cream sm:mt-52">
      <Edge fill="var(--color-forest-deep)" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-8 pb-14 sm:px-8 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-display text-[2rem] leading-[1.05] lg:text-[2.8rem]"><StoreStatus /></h2>
          <div className="mt-7"><Hours /></div>
        </div>
        <div className="md:pt-2">
          <address className="font-display text-[1.45rem] leading-snug not-italic lg:text-[1.8rem]">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
          </address>
          <p className="mt-4 text-lg">EBT/SNAP accepted in the store.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun paper">Directions</a>
            <a href={site.phoneHref} className="btn paper tabular-nums">{site.phone}</a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 pb-10 text-base sm:px-8">
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/" className="py-1 underline-offset-4 hover:underline">Home</Link>
          <Link href="/products" className="py-1 underline-offset-4 hover:underline">Find a food</Link>
          <Link href="/contact" className="py-1 underline-offset-4 hover:underline">Contact</Link>
        </nav>
        <p className="py-1">© {new Date().getFullYear()} {site.legalName}</p>
      </div>
    </footer>
  );
}
