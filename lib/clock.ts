export type Hours = { weekdays: string[]; opens: string; closes: string }[];
export type SpecialHours = Record<string, "closed" | { opens: string; closes: string }>;
/** One day at the store. `opens` is empty when it stays closed. */
export type StoreDay = { date: string; weekday: number; special: boolean; opens: string; closes: string };
/** `next` is how many days from today the store opens again; -1 while it is open. */
export type StoreState = { open: boolean; next: number; days: StoreDay[] };

/**
 * Is the store open at this instant, by the clock on its own wall? `days` starts with today.
 *
 * Keep this function self-contained (no imports, no outer names): components/door.tsx
 * prints its source into the page so the sign is right before anything else loads.
 */
export function storeState(at: number, hours: Hours, special: SpecialHours, timeZone: string): StoreState {
  const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const p: Record<string, string> = {};
  new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(at)
    .forEach((x) => { p[x.type] = x.value; });
  const now = (p.hour === "24" ? "00" : p.hour) + ":" + p.minute; // some old phones call midnight 24

  const days: StoreDay[] = [];
  for (let i = 0; i < 14; i++) {
    const day = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day) + i));
    const date = day.toISOString().slice(0, 10);
    const weekday = day.getUTCDay();
    const usual = hours.filter((h) => h.weekdays.indexOf(names[weekday]) >= 0)[0];
    const own = special[date];
    const today = own || usual;
    const shut = !today || today === "closed";
    days.push({ date, weekday, special: !!own, opens: shut ? "" : today.opens, closes: shut ? "" : today.closes });
  }

  const open = !!days[0].opens && now >= days[0].opens && now < days[0].closes;
  let next = -1;
  for (let i = 0; !open && next < 0 && i < days.length; i++) {
    if (days[i].opens && (i > 0 || now < days[i].opens)) next = i;
  }
  return { open, next, days };
}
