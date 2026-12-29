export type Hours = { weekdays: string[]; opens: string; closes: string }[];
export type StoreState = {
  open: boolean;
  line: string;
  weekday: string;
  phase: "morning" | "midday" | "dusk" | "night";
  /** 0 at opening, 1 at closing. */
  progress: number;
};

/**
 * Is the store open at this instant, by the clock on its own wall?
 *
 * Keep this function self-contained (no imports, no outer names): the layout
 * also prints its source into the page so the sky is right before first paint.
 */
export function storeState(at: number, hours: Hours, timeZone: string): StoreState {
  const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const parts: Record<string, string> = {};
  new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(at)
    .forEach((p) => { parts[p.type] = p.value; });
  const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const say = (t: string) => {
    const h = Number(t.slice(0, 2));
    return (h % 12 || 12) + ":" + t.slice(3) + (h < 12 ? "\u00a0am" : "\u00a0pm"); // the time never breaks across lines
  };
  const hoursOn = (day: string) => hours.filter((h) => h.weekdays.indexOf(day) >= 0)[0];

  const weekday = parts.weekday;
  const now = Number(parts.hour) * 60 + Number(parts.minute);
  const today = hoursOn(weekday);

  if (today && now >= mins(today.opens) && now < mins(today.closes)) {
    const progress = (now - mins(today.opens)) / (mins(today.closes) - mins(today.opens));
    const phase = progress < 0.25 ? "morning" : progress < 0.7 ? "midday" : "dusk";
    return { open: true, line: "Open now, until " + say(today.closes), weekday, phase, progress };
  }

  let line = "Closed";
  for (let i = today && now < mins(today.opens) ? 0 : 1; i < 8; i++) {
    const day = names[(names.indexOf(weekday) + i) % 7];
    const next = hoursOn(day);
    if (next) {
      line = "Closed. Opens " + say(next.opens) + " " + (i === 0 ? "today" : i === 1 ? "tomorrow" : "on " + day);
      break;
    }
  }
  return { open: false, line, weekday, phase: "night", progress: 0 };
}

/** "09:30" to "9:30 am" */
export function clockTime(t: string) {
  const h = Number(t.slice(0, 2));
  return `${h % 12 || 12}:${t.slice(3)} ${h < 12 ? "am" : "pm"}`;
}
