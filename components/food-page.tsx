import { called, noteOf, type Food } from "@/lib/foods";
import { table } from "@/lib/table";
import { href, t, type Lang } from "@/lib/words";
import Back from "./back";
import { Visit } from "./door";
import { Picture } from "./food";
import Header from "./header";
import { Icon } from "./icons";
import { Call } from "./links";

/** One food, up close: what it looks like and everything people call it. */
export default function FoodPage({ lang, food }: { lang: Lang; food: Food }) {
  const { name, others } = called(food, lang);
  const note = noteOf(food, lang);
  const onTable = table.some((p) => p.id === food.id);
  return (
    <>
      <Header lang={lang} path={`products/${food.id}`} />
      <main>
        <div className="table"><div className="wrap close-up">
          <Back lang={lang} to={`${href(lang, onTable ? "" : "products")}#${food.id}`} />
          <div className="pic"><Picture food={food} sizes="(min-width: 1080px) 640px, 100vw" eager /></div>
          <div className="plate">
            <h1>{name}</h1>
            {note && <p className="note">{note}</p>}
            {others.length > 0 && (
              <>
                {others.length > 1 && <h2>{t(lang, "one_food")}</h2>}
                <ul>{others.map((n) => <li key={n.name}><b>{n.name}</b>{n.from}</li>)}</ul>
              </>
            )}
            <p className="ask">{t(lang, "sure_today")}</p>
            <Call lang={lang} full />
            <a className="press quiet" data-list href={href(lang, "products")}><Icon name="foods" /><span>{t(lang, "all_foods")}</span></a>
          </div>
        </div></div>
        <div className="front"><div className="wrap"><Visit lang={lang} /></div></div>
      </main>
    </>
  );
}
