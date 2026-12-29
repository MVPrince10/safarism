"use client";

import { useEffect, useSyncExternalStore } from "react";
import { aisles, findFoods, foods, plain, type Food } from "@/lib/foods";
import { site } from "@/lib/site";
import FoodArt from "./food-art";

/* The search box sits in the scene and the results sit on the page below, so the
   words typed live in a small store the two share. The address keeps ?q= for links. */
let query = "";
const listeners = new Set<() => void>();
function setQuery(q: string) {
  query = q;
  listeners.forEach((l) => l());
}
function useQuery() {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l); },
    () => query,
    () => "",
  );
}

const TRY = ["Pondu", "Matoke", "Ulezi", "Maharage", "Dodo"];

export function FinderInput() {
  const q = useQuery();

  useEffect(() => {
    const read = () => setQuery(new URLSearchParams(location.search).get("q") ?? "");
    // On a slow phone people type before this script arrives. Keep what they typed.
    const early = (document.getElementById("q") as HTMLInputElement).value;
    if (early) setQuery(early);
    else read();
    addEventListener("popstate", read);
    return () => removeEventListener("popstate", read);
  }, []);

  // Wait for a pause in the typing: Safari refuses more than 100 address changes in 30 seconds.
  useEffect(() => {
    const timer = setTimeout(() => {
      const url = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : location.pathname;
      if (new URLSearchParams(location.search).get("q") !== (q.trim() || null)) history.replaceState(null, "", url);
    }, 400);
    return () => clearTimeout(timer);
  }, [q]);

  return (
    <form
      role="search"
      data-searching={q.trim() ? "" : undefined}
      className="max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        // Puts the phone's keyboard away and shows the food.
        (document.activeElement as HTMLElement | null)?.blur();
        document.getElementById("foods")?.scrollIntoView();
      }}
    >
      <label htmlFor="q" className="sr-only">Food name, in any language</label>
      <div className="paper flex items-center bg-white text-ink">
        <input
          id="q" name="q" type="text" inputMode="search" enterKeyHint="search" autoComplete="off" autoCapitalize="none" spellCheck={false}
          value={q} onChange={(e) => setQuery(e.target.value)} placeholder="Type any name"
          className="paper h-16 min-w-0 flex-1 bg-transparent px-5 font-display text-2xl placeholder:text-[#6b7260] sm:h-20 sm:text-3xl"
        />
        {q && (
          <button type="button" onClick={() => { setQuery(""); document.getElementById("q")?.focus(); }} className="paper mr-2 h-12 px-4 text-lg font-semibold underline underline-offset-4">
            Clear
          </button>
        )}
      </div>
      <div className="try mt-4 flex flex-wrap gap-2">
        {TRY.map((t) => (
          <button key={t} type="button" onClick={() => setQuery(t)} className="paper min-h-11 bg-cream px-4 text-[1.0625rem] font-semibold text-ink hover:bg-white">
            {t}
          </button>
        ))}
      </div>
    </form>
  );
}

// Shifted by one each row, so no colour touches itself in two columns or in four.
const GROUNDS = ["bg-amber", "bg-rust text-cream", "bg-leaf", "bg-cream-deep"];
const ground = (i: number) => GROUNDS[(i + Math.floor(i / 4)) % 4];

/** Name first, the way people ask for it, then plain English. */
function Tile({ food, i }: { food: Food; i: number }) {
  return (
    <li className={`paper overflow-hidden ${ground(i)}`}>
      <FoodArt name={food.art!} className="mx-auto w-full max-w-[250px] p-5 pb-2" />
      <div className="p-3 pt-1 min-[380px]:p-4 min-[380px]:pt-1 sm:p-5 sm:pt-2">
        <h2 className="font-display text-[clamp(0.9rem,4.9vw,1.6rem)] leading-[1.12] md:text-[clamp(1.05rem,1.9vw,1.6rem)]">
          {food.names!.map((n) => <span key={n.name} className="block">{n.name}</span>)}
        </h2>
        <p className="mt-1.5 leading-snug font-semibold">{food.en}</p>
        <p className="mt-2 hidden text-[1.0625rem] leading-snug lg:block">{food.note}</p>
      </div>
    </li>
  );
}

function Row({ food }: { food: Food }) {
  return (
    <li className="break-inside-avoid py-2">
      {food.names && <p className="font-display text-xl leading-tight text-forest">{food.names.map((n) => n.name).join(", ")}</p>}
      <p className="leading-snug">{food.en}</p>
    </li>
  );
}

/** The best match. It answers in the visitor's own word: that name comes first and biggest. */
function Best({ food, q }: { food: Food; q: string }) {
  const names = food.names ?? [{ name: food.en, from: "" }];
  const typed = Math.max(0, names.findIndex((n) => plain(n.name).startsWith(plain(q))));
  const [first, ...others] = [names[typed], ...names.filter((_, i) => i !== typed)];
  return (
    <div className={`paper grid items-center gap-x-10 bg-amber p-6 sm:p-10 ${food.art ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : ""}`}>
      <div>
        <h2 className="font-display text-[clamp(2.9rem,9vw,7rem)] leading-none [overflow-wrap:anywhere]">{first.name}</h2>
        <p className="mt-1.5 text-xl leading-snug">
          {food.names ? <><span className="font-semibold">{food.en}</span>. {first.from}.</> : "On our list."}
        </p>
        {others.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
            {others.map((n) => (
              <li key={n.name}>
                <span className="block font-display text-[1.6rem] leading-tight sm:text-[2rem]">{n.name}</span>
                <span className="block text-base leading-snug">{n.from}</span>
              </li>
            ))}
          </ul>
        )}
        {food.note && <p className="mt-5 max-w-prose text-xl leading-normal">{food.note}</p>}
        <p className="mt-5">
          Want to be sure it is in today? <a href={site.phoneHref} className="font-semibold whitespace-nowrap underline underline-offset-4">Call {site.phone}</a>
        </p>
      </div>
      {food.art && <FoodArt name={food.art} className="mx-auto mt-6 w-full max-w-[230px] md:mt-0 md:max-w-[380px]" />}
    </div>
  );
}

const Rows = ({ items }: { items: Food[] }) => <ul className="gap-x-10 sm:columns-2">{items.map((f) => <Row key={f.id} food={f} />)}</ul>;

export function FinderResults() {
  const q = useQuery().trim();
  const [best, ...more] = findFoods(q);
  return (
    <div id="foods" className="scroll-mt-6">
      <p role="status" className="sr-only">
        {q && (best ? `${best.en}${more.length ? `, and ${more.length} more` : ""}` : `Nothing for ${q}`)}
      </p>
      {!q && (
        <>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {foods.filter((f) => f.art).map((f, i) => <Tile key={f.id} food={f} i={i} />)}
          </ul>
          <h2 className="mt-20 font-display text-[2.2rem] leading-[1.02] text-forest sm:mt-28 sm:text-[3.6rem]">Also in the store</h2>
          {aisles.map((aisle) => (
            <section key={aisle} className="mt-12 grid gap-x-16 gap-y-3 sm:mt-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <h3 className="max-w-[16ch] font-display text-[1.6rem] leading-[1.1] text-rust sm:text-[1.9rem]">{aisle}</h3>
              <Rows items={foods.filter((f) => f.aisle === aisle && !f.art)} />
            </section>
          ))}
        </>
      )}
      {best && <Best food={best} q={q} />}
      {more.length > 0 && (
        <section className="mt-12 grid gap-x-16 gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 className="text-2xl leading-tight font-semibold sm:text-[1.7rem]">Also close to “{q}”</h2>
          <Rows items={more} />
        </section>
      )}
      {q && !best && (
        <div className="paper max-w-3xl bg-amber p-6 sm:p-10">
          <h2 className="font-display text-[1.9rem] leading-[1.05] sm:text-[2.8rem]">That name is not on our list</h2>
          <p className="mt-3 text-xl leading-normal">Call and we&apos;ll check the shelf. We may know it by another name.</p>
          <a href={site.phoneHref} className="btn paper mt-6 tabular-nums">Call {site.phone}</a>
        </div>
      )}
    </div>
  );
}
