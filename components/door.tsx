import { site, hours } from "@/lib/site";
import { clockTime, href, t, type Lang } from "@/lib/words";
import { Icon } from "./icons";
import { Call, Directions } from "./links";

const day = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"] as const;
const usual = (weekday: number) => hours.find((h) => h.weekdays.some((d) => d.toLowerCase() === day[weekday]))!;

/** Open or closed. Until the page script has read the clock it only says what is always true. */
export function DoorSign({ lang }: { lang: Lang }) {
  const latest = hours.every((h) => h.closes === hours[0].closes) ? hours[0].closes : null;
  return (
    <div className="plate state" id="state" suppressHydrationWarning>
      <div className="now">
        <Icon name="clock" className="unsure" /><Icon name="open" className="sun" /><Icon name="shut" className="moon" />
        <p className="line" id="line" suppressHydrationWarning>{latest ? t(lang, "open_daily", { time: clockTime(lang, latest) }) : t(lang, "hours")}</p>
      </div>
      <div className={t(lang, "hours").length > 9 || t(lang, "ebt").length > 24 ? "here long" : "here"}>
        <div>
          <p className="where">{site.address.street}<span>{site.address.city}, {site.address.state} {site.address.zip}</span></p>
          <p className="ebt">{t(lang, "ebt")}</p>
        </div>
        <a className="press" href="#hours"><Icon name="clock" /><span>{t(lang, "hours")}</span></a>
      </div>
    </div>
  );
}

/** Hours, address and the ways to reach the store, at the foot of every page. The page script puts today first. */
export function Visit({ lang, write = true }: { lang: Lang; write?: boolean }) {
  return (
    <section className="plate two-rim visit" id="hours">
      <h2>{t(lang, "hours")}</h2>
      <dl className="days" id="days">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <div key={d} suppressHydrationWarning>
            <dt suppressHydrationWarning>{t(lang, day[d])}</dt>
            <dd suppressHydrationWarning>{t(lang, "hours_range", { open: clockTime(lang, usual(d).opens), close: clockTime(lang, usual(d).closes) })}</dd>
          </div>
        ))}
      </dl>
      <div className="facts">
        <p>{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}</p>
        <a className="tel" href={site.phoneHref}><Icon name="call" />{site.phone.replaceAll("-", "\u2011")}</a>
        <p>{t(lang, "ebt")}</p>
      </div>
      <div className="do"><Call lang={lang} full /><Directions lang={lang} /></div>
      {write && <a className="press quiet" href={href(lang, "contact")}><Icon name="write" /><span>{t(lang, "write_us")}</span></a>}
    </section>
  );
}
