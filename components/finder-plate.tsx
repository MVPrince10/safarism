import { called, findable, foods } from "@/lib/foods";
import { href, t, type Lang } from "@/lib/words";
import Finder from "./finder";
import { Picture } from "./food";
import { Icon } from "./icons";
import { Call } from "./links";

/** The finder with its words in one language. */
export default function FinderPlate({ lang }: { lang: Lang }) {
  const leaf = foods[0]; // cassava leaves: the food with the most names
  return (
    <Finder foods={findable(lang)} action={href(lang, "products")} call={<Call lang={lang} full />}
      find={<><Icon name="find" /><span>{t(lang, "find_it")}</span></>}
      such={
        <div className="such">
          <p className="said">{t(lang, "one_food")}</p>
          <a className="food" href={href(lang, `products/${leaf.id}`)}>
            <span className="pic"><Picture food={leaf} sizes="270px" /></span>
            <span className="press">{called(leaf, lang).home.map((n) => <span key={n}>{n}</span>)}</span>
          </a>
        </div>
      }
      words={{ title: t(lang, "ask_home"), label: t(lang, "type_name"), find: t(lang, "find_it"), none: t(lang, "not_on_list"), more: t(lang, "and_more") }} />
  );
}

/** The paper strip at the head of the table, with the way to type a name instead. */
export function FindStrip({ lang, title, as: Title = "h2" }: { lang: Lang; title: "find_food" | "all_foods"; as?: "h1" | "h2" }) {
  return (
    <div className="strip-row">
      <div className="strip"><Title>{t(lang, title)}</Title><p>{t(lang, "tap_picture")}</p></div>
      <a className="press type" href="#find"><Icon name="find" /><span>{t(lang, "type_any")}</span></a>
    </div>
  );
}
