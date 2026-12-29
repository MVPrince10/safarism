import { aisles, foods, picture, type Aisle } from "@/lib/foods";
import { t, type Lang } from "@/lib/words";
import Back from "./back";
import { Visit } from "./door";
import FinderPlate, { FindStrip } from "./finder-plate";
import { FoodCard, Picture } from "./food";
import Header from "./header";

/** The food whose picture stands for its aisle. */
const face: Record<Aisle, string> = { greens: "cassava-leaves", flours: "cassava-flour", dry: "beans", oils: "palm-oil", bakery: "mandazi", meat: "goat", drinks: "tea", pantry: "honey", home: "black-soap" };

export default function ProductsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} path="products" />
      <main>
        <div className="table"><div className="wrap">
          <Back lang={lang} />
          <FindStrip lang={lang} title="all_foods" as="h1" />
          <nav className="aisles" aria-label={t(lang, "we_carry")}>
            {aisles.map((a) => {
              const food = foods.find((f) => f.id === face[a])!;
              return <a key={a} className="press row" href={`#${a}`}><Picture food={food} sizes="92px" eager /><span>{t(lang, `aisle_${a}`)}</span></a>;
            })}
          </nav>
          {aisles.map((a) => (
            <section key={a} id={a} className="aisle">
              <div className="strip"><h2>{t(lang, `aisle_${a}`)}</h2></div>
              <div className="foods shelf">
                {foods.filter((f) => f.aisle === a).sort((x, y) => Number(!picture(x)) - Number(!picture(y))).map((f) => (
                  <FoodCard key={f.id} food={f} lang={lang} sizes="(min-width: 1080px) 270px, (min-width: 720px) 30vw, 46vw" />
                ))}
              </div>
            </section>
          ))}
        </div></div>
        <div className="front"><div className="wrap two">
          <FinderPlate lang={lang} />
          <Visit lang={lang} />
        </div></div>
      </main>
    </>
  );
}
