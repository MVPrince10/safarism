import { site } from "@/lib/site";
import { t, type Lang } from "@/lib/words";
import { Icon } from "./icons";

const number = site.phone.replaceAll("-", "\u2011"); // the number never breaks across lines

/** Call and Directions: the same two buttons wherever they appear. `full` says the number too. */
export function Call({ lang, full }: { lang: Lang; full?: boolean }) {
  return <a className="press call" href={site.phoneHref}><Icon name="call" /><span>{full ? t(lang, "call_number", { phone: number }) : t(lang, "call")}</span></a>;
}

export function Directions({ lang }: { lang: Lang }) {
  return <a className="press way" href={site.mapsUrl} target="_blank" rel="noopener"><Icon name="way" /><span>{t(lang, "directions")}</span></a>;
}
