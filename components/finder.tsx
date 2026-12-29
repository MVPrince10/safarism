"use client";
/* eslint-disable @next/next/no-img-element -- see components/food.tsx */

import { useEffect, useMemo, useRef, useState } from "react";
import type { Findable } from "@/lib/foods";
import { findFoods } from "@/lib/find";

type Words = Record<"title" | "label" | "find" | "none" | "more", string>;
const SHOWN = 8;

/** Type any name, see the food. Without JavaScript the button opens the page of all foods. */
export default function Finder({ foods, action, words, find, call, such }: { foods: Findable[]; action: string; words: Words; find: React.ReactNode; call: React.ReactNode; such: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const hits = useMemo(() => findFoods(query, foods), [query, foods]);

  // Letters typed before the page's script loaded, or carried here in the address
  useEffect(() => {
    setQuery(input.current?.value || new URLSearchParams(location.search).get("q") || "");
  }, []);

  const typed = /[\p{L}\p{N}]/u.test(query);
  return (
    <section className="plate find" id="find">
      <h2>{words.title}</h2>
      <form action={action} role="search" onSubmit={(e) => {
        e.preventDefault();
        input.current?.blur(); // puts the phone's keyboard away
        answer.current?.scrollIntoView({ block: "center" });
      }}>
        <label htmlFor="q">{words.label}</label>
        <input ref={input} id="q" name="q" type="text" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="search" />
        <button className="press way">{find}</button>
      </form>
      <div ref={answer} className="hits" aria-live="polite">
        {hits.length > 0 && (
          <div className="rows">
            {hits.slice(0, SHOWN).map((f) => (
              <a key={f.id} className="press row" href={`${action}/${f.id}`}>
                {f.art && <img src={`/foods/${f.id}-400.webp`} alt="" width={92} height={72} />}
                <span>{f.name}{f.under && <small>{f.under}</small>}</span>
              </a>
            ))}
          </div>
        )}
        {hits.length > SHOWN && <p className="said"><a href={action}>{words.more.replace("{count}", String(hits.length - SHOWN))}</a></p>}
        {typed && hits.length === 0 && <><p className="said">{words.none}</p>{call}</>}
      </div>
      {!typed && such}
    </section>
  );
}
