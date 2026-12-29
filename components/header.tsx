/* eslint-disable @next/next/no-img-element -- small painted sign pieces, already at their size */
import { site } from "@/lib/site";
import { href, languages, t, type Lang } from "@/lib/words";
import { DoorSign } from "./door";
import { Icon } from "./icons";
import { Call, Directions } from "./links";
import PageScript from "./page-script";

const LanguageLinks = ({ lang, path }: { lang?: Lang; path: string }) =>
  languages.map((l) => (
    <a key={l.code} className="press" href={href(l.code, path)} hrefLang={l.code} lang={l.code} data-language={l.code} aria-current={l.code === lang ? "true" : undefined}>
      {l.name}
    </a>
  ));

// Shown first on the phone's button. Tshiluba and Kikongo speakers mostly read one of these; Zambia and Malawi have English.
const first: Lang[] = ["en", "fr", "sw", "rn", "rw", "ln", "lg"];

/** All eleven at once where there is room, or when asked for. On a phone one button that shows two lines of names and opens them all. */
export function Languages({ lang, path, brief, all }: { lang: Lang; path: string; brief?: boolean; all?: boolean }) {
  const here = languages.find((l) => l.code === lang)!;
  if (all) return <nav className="langs" aria-label={t(lang, "language")}><LanguageLinks path={path} /></nav>;
  return (
    <>
      <nav className="langs wide" aria-label={t(lang, "language")}><LanguageLinks lang={lang} path={path} /></nav>
      <details className={brief ? "pick brief" : "pick"}>
        <summary className="press">
          <Icon name="speak" className="speak" />
          <span className="names">
            <b>{here.name}</b>
            {!brief && first.filter((l) => l !== lang).map((l) => <span key={l} lang={l}>{languages.find((x) => x.code === l)!.name}</span>)}
          </span>
          <Icon name="down" className="down" />
        </summary>
        <nav className="langs" aria-label={t(lang, "language")}><LanguageLinks lang={lang} path={path} /></nav>
      </details>
    </>
  );
}

/** The enamel shop sign with the store's own logo. The name is real text under the painted letters, so it reads before they load. */
export function ShopSign({ lang, home }: { lang: Lang; home?: boolean }) {
  const name = (
    <span className="letters">
      Safari <span>Supermarket</span>
      <img src="/table/letters.webp" alt="" width={900} height={401} fetchPriority="high" />
    </span>
  );
  const mark = <img className="mark" src="/table/mark.webp" alt="" width={560} height={346} />;
  if (!home) return <a className="plate name small" data-list href={href(lang)} aria-label={t(lang, "home_link", { store: site.name })}>{mark}{name}</a>;
  return <div className="plate name">{mark}<h1>{name}</h1><p className="what">{t(lang, "groceries")}</p></div>;
}

export default function Header({ lang, path }: { lang: Lang; path: string }) {
  const home = path === "";
  return (
    <header className="stall">
      <div className={home ? "wrap top" : "wrap top brief"}>
        <ShopSign lang={lang} home={home} />
        {home && <DoorSign lang={lang} />}
        <div className="do"><Call lang={lang} /><Directions lang={lang} /></div>
        <Languages lang={lang} path={path} brief={!home} />
        <PageScript lang={lang} first={home && lang === "en"} />
      </div>
    </header>
  );
}
