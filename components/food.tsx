/* eslint-disable @next/next/no-img-element -- the paintings are sized ahead by scripts/foods.mjs, so no image server is needed */
import { called, picture, type Food } from "@/lib/foods";
import { table } from "@/lib/table";
import { href, type Lang } from "@/lib/words";

/** A painting at the size the screen needs. `sizes` is its width on the page. */
export function Picture({ food, sizes, eager }: { food: Food; sizes: string; eager?: boolean }) {
  const size = picture(food);
  if (!size) return null;
  const src = `/foods/${food.id}`;
  return (
    <img src={`${src}-400.webp`} srcSet={`${src}-400.webp 400w, ${src}-600.webp 600w, ${src}-800.webp 800w`} sizes={sizes} width={size[0]} height={size[1]}
      alt="" loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} />
  );
}

/** A food on the table: its picture, and a card with its names. Not painted yet: the card alone, larger. */
export function FoodCard({ food, lang, sizes, eager, style }: { food: Food; lang: Lang; sizes: string; eager?: boolean; style?: React.CSSProperties }) {
  const { name, under } = called(food, lang);
  return (
    <a className={picture(food) ? "food" : "food plain"} id={food.id} href={href(lang, `products/${food.id}`)} style={style}>
      {picture(food) && <span className="pic"><Picture food={food} sizes={sizes} eager={eager} /></span>}
      <span className="press"><span>{name}</span>{under && <small>{under}</small>}</span>
    </a>
  );
}

// A picture wider than its place grows towards the middle of the table, never over the edge
const side = ([col, span]: (typeof table)[number]["phone"]) => (col === 1 ? "flex-start" : col + span === 13 ? "flex-end" : "center");

/** Where one food lies on the home page's table. The numbers are in lib/table.ts. */
export function placed({ phone, wide, tilt, up }: (typeof table)[number]) {
  return {
    "--p": `${phone[0]} / span ${phone[1]}`, "--pw": `${phone[2]}%`, "--pu": `${phone[3]}rem`,
    "--d": `${wide[0]} / span ${wide[1]}`, "--dw": `${wide[2]}%`, "--du": `${wide[3]}rem`,
    "--ps": side(phone), "--ds": side(wide),
    "--tilt": `${tilt}deg`, "--up": `${up}rem`,
  } as React.CSSProperties;
}

// For phones it says six tenths of the truth: two dots per pixel are sharp enough on a phone with three, and cost half as much to load.
export const placedSizes = ({ phone, wide }: (typeof table)[number]) =>
  `(min-width: 1280px) ${Math.round((1230 * wide[1] * wide[2]) / 1200)}px, (min-width: 720px) ${Math.round((96 * wide[1] * wide[2]) / 1200)}vw, ${Math.round((57 * phone[1] * phone[2]) / 1200)}vw`;
