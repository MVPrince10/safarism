"use client";

import { useEffect, useSyncExternalStore } from "react";
import { storeState } from "@/lib/clock";
import { site } from "@/lib/site";

const minute = () => Math.floor(Date.now() / 60_000);

function subscribe(tick: () => void) {
  const timer = setInterval(tick, 5_000);
  document.addEventListener("visibilitychange", tick);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", tick);
  };
}

/** The store's state now, or null while the page is still the prebuilt one. */
export function useStoreState() {
  const now = useSyncExternalStore(subscribe, minute, () => 0);
  return now ? storeState(now * 60_000, site.hours, site.timeZone) : null;
}

/** Keeps the sky on the store's clock after the first paint (app/layout.tsx sets it before). */
export function Sky() {
  const state = useStoreState();
  const phase = state?.phase;
  const p = state?.progress ?? 0;
  useEffect(() => {
    if (!phase) return;
    const root = document.documentElement;
    root.dataset.phase = phase;
    root.style.setProperty("--p", String(p));
    root.style.setProperty("--h", String(4 * p * (1 - p)));
  }, [phase, p]);
  return null;
}

/** "Open now, until 9:00 pm". The layout's script fills it before React starts. */
export function StoreStatus({ className }: { className?: string }) {
  const state = useStoreState();
  return (
    <span data-status className={className} suppressHydrationWarning>
      {state?.line ?? "Open every day until 9:00 pm"}
    </span>
  );
}
