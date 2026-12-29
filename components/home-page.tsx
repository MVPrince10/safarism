import { foods } from "@/lib/foods";
import { table } from "@/lib/table";
import { href, t, type Lang } from "@/lib/words";
import { Visit } from "./door";
import FinderPlate, { FindStrip } from "./finder-plate";
import { FoodCard, placed, placedSizes } from "./food";
import Header from "./header";
import { Icon } from "./icons";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} path="" />
      <main>
        <div className="table"><div className="wrap">
          <FindStrip lang={lang} title="find_food" />
          <div className="foods laid">
            {table.map((place, i) => (
              <FoodCard key={place.id} food={foods.find((f) => f.id === place.id)!} lang={lang} style={placed(place)} sizes={placedSizes(place)} eager={i < 4} />
            ))}
          </div>
          <a className="press way every" href={href(lang, "products")}><Icon name="foods" /><span>{t(lang, "see_all")}</span></a>
        </div></div>
        <div className="front"><div className="wrap two">
          <FinderPlate lang={lang} />
          <Visit lang={lang} />
        </div></div>
      </main>
    </>
  );
}
