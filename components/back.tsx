import { href, t, type Lang } from "@/lib/words";
import { Icon } from "./icons";

/** The way back, at the top of every page but home. The page script returns to the same spot when it can. */
export default function Back({ lang, to = href(lang) }: { lang: Lang; to?: string }) {
  return <div className="back"><a className="press" data-back href={to}><Icon name="back" /><span>{t(lang, "back")}</span></a></div>;
}
