import type { Metadata } from "next";
import Link from "next/link";
import FoodArt from "@/components/food-art";
import Scene from "@/components/scene";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Scene ground="var(--color-leaf)">
        <h1 className="mt-10 max-w-[13ch] font-display text-[2.6rem] leading-[1] sm:mt-14 sm:text-[4.4rem]">This page is not here</h1>
        <p className="mt-4 max-w-[40ch] text-xl leading-snug font-semibold">The link may be old.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-sun btn-sky paper">Find a food</Link>
          <Link href="/" className="btn paper">Home</Link>
        </div>
      </Scene>
      <div className="-mb-40 bg-leaf pb-40 sm:-mb-52 sm:pb-52">
      <div className="mx-auto grid max-w-5xl grid-cols-3 gap-6 px-5 pt-12 sm:gap-14 sm:px-8">
        <FoodArt name="mandazi" />
        <FoodArt name="tea" />
        <FoodArt name="sambusa" />
      </div>
      </div>
    </>
  );
}
