"use client";

import { clockTime } from "@/lib/clock";
import { site } from "@/lib/site";
import { useStoreState } from "./store-clock";

export default function Hours() {
  const today = useStoreState()?.weekday;
  return (
    <dl className="max-w-md text-lg">
      {site.hours.map((h) => {
        const on = today !== undefined && h.weekdays.includes(today);
        return (
          <div key={h.days} className={`paper flex flex-wrap justify-between gap-x-6 px-4 py-2.5 -mx-4 ${on ? "bg-sun text-ink font-semibold" : ""}`}>
            <dt>
              {h.days}
              {on && <span className="sr-only"> (today)</span>}
            </dt>
            <dd className="tabular-nums">{clockTime(h.opens)} to {clockTime(h.closes)}</dd>
          </div>
        );
      })}
    </dl>
  );
}
