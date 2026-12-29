"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { site } from "@/lib/site";
import Edge from "./edge";
import { StoreStatus } from "./store-clock";

/** Phone menu. A native modal dialog, so Escape, focus and the back layer come for free. */
export default function Menu({ art }: { art: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  const item = "block py-2.5 font-display text-[2.4rem] leading-tight";
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => ref.current?.showModal()} className="paper min-h-12 bg-cream px-5 font-display text-ink">
        Menu
      </button>
      <dialog ref={ref} aria-label="Menu" className="menu m-0 h-dvh max-h-none w-screen max-w-none">
        <div className="flex min-h-full flex-col">
          <div className="flex justify-end px-5 pt-4">
            <button type="button" onClick={close} className="paper min-h-12 bg-cream px-5 font-display text-ink">Close</button>
          </div>
          <nav aria-label="Menu" className="flex-1 relative z-10 px-5 pt-4 pb-56" onClick={close}>
            <Link href="/" className={item}>Home</Link>
            <Link href="/products" className={item}>Find a food</Link>
            <a href="#visit" className={item}>Hours</a>
            <Link href="/contact" className={item}>Contact</Link>
          </nav>
          <div className="front px-5 pb-8">
            {art}
            <Edge fill="var(--front)" />
            <p className="relative font-display text-xl"><StoreStatus /></p>
            <div className="relative mt-4 grid grid-cols-2 gap-3">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun paper">Directions</a>
              <a href={site.phoneHref} className="btn paper">Call</a>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
