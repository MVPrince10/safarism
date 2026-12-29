import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Edge from "@/components/edge";
import FoodArt from "@/components/food-art";
import Scene from "@/components/scene";
import { StoreStatus } from "@/components/store-clock";
import { foods, type Food } from "@/lib/foods";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// How wide each word is in Bowlby One, in ems, so every name can fill its column.
// Measured with canvas measureText; a new name here needs its width.
const EM: Record<string, number> = {
  Safari: 3.66, Supermarket: 8, Isombe: 4.53, Sombe: 4.05, Pondu: 3.69, Kisamvu: 5.4, Igitoki: 4.01, Matoke: 4.64,
  Imyumbati: 6.42, Muhogo: 4.84, Manioc: 4.44, Ibishyimbo: 6.69, Maharage: 6.17,
};
const Fit = ({ word }: { word: string }) => <span className={/[gyp]/.test(word) ? "fit tail" : "fit"} style={{ "--em": EM[word] } as CSSProperties}>{word}</span>;

const food = (id: string) => foods.find((f) => f.id === id)!;

const HILLS = [
  { food: food("cassava-leaves"), ground: "var(--color-amber)", ink: "text-ink" },
  { food: food("green-bananas"), ground: "var(--color-rust)", ink: "text-cream" },
  { food: food("cassava-root"), ground: "var(--color-leaf)", ink: "text-ink" },
  { food: food("beans"), ground: "#f6dfae", ink: "text-ink" },
];
const REST = foods.filter((f) => f.art && !HILLS.some((h) => h.food === f));

function Hill({ item, i }: { item: (typeof HILLS)[number]; i: number }) {
  const f: Food = item.food;
  return (
    <section className={`stratum ${item.ink}`} style={{ background: item.ground }}>
      <Edge fill={item.ground} line={i + 1} />
      <div className="mx-auto grid max-w-7xl items-center gap-x-10 gap-y-8 px-5 pt-8 pb-32 lg:gap-x-16 sm:px-8 sm:pb-44 md:grid-cols-2">
        <FoodArt name={f.art!} className={`settle mx-auto w-4/5 max-w-[480px] md:w-full ${i % 2 ? "md:order-2" : ""}`} />
        <div>
          <h3 className="text-2xl font-semibold">{f.en}</h3>
          <ul className="names mt-4 space-y-3">
            {f.names!.map((n) => (
              <li key={n.name}>
                <Fit word={n.name} />
                <span className="block text-lg leading-snug">{n.from}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[46ch] text-xl leading-normal">{f.note}</p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Scene
        kind="home"
        front={
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-display text-[clamp(1.15rem,5.8vw,1.42rem)] leading-[1.1] text-balance sm:text-[2.2rem]"><StoreStatus /></p>
              <p className="mt-1.5 text-lg leading-snug">{site.address.street}, {site.address.city}<span className="block lg:inline"><span className="hidden lg:inline">. </span>EBT/SNAP accepted</span></p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:flex">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sun paper">Directions</a>
              <a href={site.phoneHref} className="btn paper">Call<span className="hidden whitespace-nowrap tabular-nums lg:inline"> {site.phone}</span></a>
            </div>
            <Link href="/products" className="-mb-3 py-1 text-lg leading-snug lg:hidden">Isombe, matoke, ulezi? <span className="font-semibold whitespace-nowrap underline underline-offset-4">Find a food</span></Link>
          </div>
        }
      >
        <div className="names mt-4 max-w-[min(100%,60svh)] sm:mt-2 md:max-w-[min(46vw,72svh)]">
          <h1><Fit word="Safari" /> <Fit word="Supermarket" /></h1>
        </div>
      </Scene>

      <section className="stratum bg-cream">
        <Edge fill="var(--color-cream)" line={2} />
        <div className="mx-auto grid max-w-7xl items-end gap-x-16 grid-cols-1 gap-y-6 px-5 pt-10 pb-32 sm:px-8 sm:pt-12 sm:pb-48 md:grid-cols-2">
          <h2 className="font-display text-[2.6rem] leading-[1] text-forest sm:text-[clamp(3.4rem,5.6vw,5rem)]">What do you call it at home?</h2>
          <div>
            <p className="max-w-[46ch] text-xl leading-normal">One food can have four names. Type the one you know and see if we carry it.</p>
            <form action="/products" role="search" className="mt-6 flex flex-wrap gap-3">
              <label htmlFor="home-q" className="sr-only">Food name, in any language</label>
              <input id="home-q" name="q" type="text" inputMode="search" enterKeyHint="search" autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Pondu, matoke, ulezi" className="paper h-16 min-w-0 flex-[1_1_16rem] border-[3px] border-forest bg-white px-5 font-display text-xl placeholder:text-[#6b7260]" />
              <button className="btn btn-sun paper h-16 grow sm:grow-0">Find it</button>
            </form>
          </div>
        </div>
      </section>

      {HILLS.map((h, i) => <Hill key={h.food.id} item={h} i={i} />)}

      <section className="stratum bg-forest text-cream">
        <Edge fill="var(--color-forest)" line={2} />
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-32 sm:px-8 sm:pb-48">
          <h2 className="font-display text-[2.2rem] leading-[1.02] sm:text-[3.6rem]">Also on the shelves</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-14">
            {REST.map((f) => (
              <li key={f.id}>
                <a href={`/products?q=${encodeURIComponent(f.names![0].name)}`} className="group block">
                  <FoodArt name={f.art!} className="w-full transition-transform group-hover:-rotate-3" />
                  <span className="mt-3 block font-display text-[clamp(1.1rem,4.7vw,1.6rem)] sm:text-[clamp(1.05rem,2.3vw,1.6rem)] leading-[1.1] underline-offset-4 group-hover:underline">{f.names![0].name}</span>
                  <span className="block leading-snug">{f.en}</span>
                </a>
              </li>
            ))}
          </ul>
          <Link href="/products" className="btn btn-sun paper mt-12">See everything we carry</Link>
        </div>
      </section>

      <section className="stratum bg-cream">
        <Edge fill="var(--color-cream)" />
        <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-10 px-5 pt-8 sm:px-8 sm:pt-12 md:grid-cols-2">
        <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-t-full border-[7px] border-b-0 border-amber">
          <Image
            src="/photos/store-1.jpg"
            alt="Inside the store: full shelves on both sides, two women at the counter, and a string of African flags overhead"
            width={810} height={540} sizes="(min-width: 480px) 660px, 150vw"
            className="aspect-square w-full object-cover object-[52%_50%]"
          />
        </div>
        <div>
          <h2 className="font-display text-[2.2rem] leading-[1.02] text-forest sm:text-[3.6rem]">Come in and look around</h2>
          <div className="mt-5 max-w-[46ch] space-y-4 text-xl leading-normal">
            <p>We are a family-run store on Burton Street. There is flour by the sack, a freezer of cassava leaves, tea from Kenya, and the rice, oil and soap you need every week.</p>
            <p>If you have never cooked any of this, ask us. If we don&apos;t have what you came for, we&apos;ll tell you.</p>
            <p>What is on the shelf changes, so call first if you are driving far.</p>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}
