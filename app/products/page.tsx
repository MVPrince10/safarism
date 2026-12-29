import type { Metadata } from "next";
import { FinderInput, FinderResults } from "@/components/finder";
import Scene from "@/components/scene";

export const metadata: Metadata = {
  title: "Find a food",
  description:
    "African and international groceries in Grand Rapids, MI. Look up isombe, sombe, pondu, matoke, igitoki, amasaka, ulezi, palm oil, fufu, sambusa, mandazi and more by the name you know.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <Scene>
        <h1 className="mt-10 max-w-[16ch] font-display text-[2.6rem] leading-[1] sm:mt-14 sm:text-[4.4rem]">What are you looking for?</h1>
        <p className="mt-4 mb-6 max-w-[40ch] text-xl leading-snug font-semibold">Type the name you know and we&apos;ll match it.</p>
        <FinderInput />
      </Scene>
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-10">
        <FinderResults />
      </div>
    </>
  );
}
