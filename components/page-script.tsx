import { storeState } from "@/lib/clock";
import { hours, site, specialHours } from "@/lib/site";
import { clockTime, t, type Lang, type Word } from "@/lib/words";

type Setup = ReturnType<typeof setup>;
const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

function setup(lang: Lang, first: boolean) {
  const times = [...hours, ...Object.values(specialHours).filter((h) => h !== "closed")].flatMap((h) => [h.opens, h.closes]);
  return {
    first, hours, special: specialHours, zone: site.timeZone,
    say: Object.fromEntries(times.map((time) => [time, clockTime(lang, time)])),
    day: days.map((d) => t(lang, d as Word)),
    on: days.map((d) => t(lang, `on_${d}` as Word)),
    open: t(lang, "open_now"), today: t(lang, "closed_today"), tomorrow: t(lang, "closed_tomorrow"), later: t(lang, "closed_day"),
    shut: t(lang, "closed"), now: t(lang, "today"), range: t(lang, "hours_range"),
  };
}

/**
 * Runs in the browser before the framework loads, and on phones where it never does.
 * Self-contained: only its arguments and the page. The page works without it, with plain hours and plain links.
 */
function page(read: typeof storeState, c: Setup) {
  const put = (e: Element | null, text: string) => { if (e && e.textContent !== text) e.textContent = text; };

  // The open sign, and the hours with today first
  const tell = () => {
    const s = read(Date.now(), c.hours, c.special, c.zone);
    const next = s.days[Math.max(s.next, 0)];
    const line = s.open ? c.open.replace("{time}", c.say[next.closes])
      : s.next < 0 ? c.shut
      : (s.next === 0 ? c.today : s.next === 1 ? c.tomorrow : c.later).replace("{time}", c.say[next.opens]).replace("{day}", c.on[next.weekday]);
    put(document.getElementById("line"), line);
    const sign = document.getElementById("state");
    if (sign) sign.className = "plate state " + (s.open ? "open" : "shut");
    document.querySelectorAll("#days > div").forEach((row, i) => {
      const d = s.days[i];
      row.className = (i === 0 ? "today" : "") + (d.special ? " special" : "");
      put(row.children[0], i === 0 ? c.now + ", " + c.day[d.weekday] : c.day[d.weekday]);
      put(row.children[1], d.opens ? c.range.replace("{open}", c.say[d.opens]).replace("{close}", c.say[d.closes]) : c.shut);
    });
  };
  const safely = () => { try { tell(); } catch { /* a phone without time zones keeps the plain hours */ } };
  safely();
  document.addEventListener("DOMContentLoaded", safely); // the hours come further down the page
  setInterval(safely, 20000);
  window.addEventListener("pageshow", safely);

  // The language chosen last time, or the phone's own, but only for someone arriving at the front door
  const inside = document.referrer.indexOf(location.origin + "/") === 0;
  const link = (code: string) => document.querySelector<HTMLAnchorElement>(`a[data-language="${code}"]`);
  if (c.first && !inside) {
    let kept: string | null = null;
    try { kept = localStorage.getItem("safari-language"); } catch { /* private window */ }
    const code = kept || navigator.languages.map((l) => l.split("-")[0]).filter(link)[0];
    if (code && code !== "en" && link(code)) location.replace(link(code)!.href);
  }

  // The opened list of languages rises to the top, so that all eleven show
  document.addEventListener("toggle", (e) => {
    const box = e.target as HTMLDetailsElement;
    if (box.open) box.scrollIntoView();
  }, true);

  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-language], a[data-back], a.food, a.row");
    if (!a || e.metaKey || e.ctrlKey) return;
    if (a.dataset.language) {
      try { localStorage.setItem("safari-language", a.dataset.language); } catch { /* private window */ }
    } else if (a.dataset.back !== undefined) {
      // Back to the very spot they came from, if that was a page of foods in this language
      const from = document.referrer.split("#")[0].split("?")[0];
      const lists = [].slice.call(document.querySelectorAll("a[data-list]")).map((l: HTMLAnchorElement) => l.href.split("#")[0]);
      if (history.length > 1 && lists.indexOf(from) >= 0) { e.preventDefault(); history.back(); }
    } else {
      const picture = a.querySelector<HTMLElement>("img");
      if (picture) picture.style.setProperty("view-transition-name", "food"); // it comes up from where it lay
    }
  });
}

export default function PageScript({ lang, first }: { lang: Lang; first: boolean }) {
  const data = JSON.stringify(setup(lang, first)).replace(/</g, "\\u003c");
  return <script dangerouslySetInnerHTML={{ __html: `(${page})(${storeState},${data})` }} />;
}
