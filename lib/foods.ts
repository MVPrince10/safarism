import { plain } from "./find";
import pictures from "./pictures.json";
import { isWord, languages, t, type Lang, type Word } from "./words";
import words from "./words.json";

// What is on the shelves, from the store's own item list (2026-12-20). No prices: the register holds them.
// `names` are the store's own names for a food, with where each is said: a language code, or the
// word for a place (sw_congo, congo, uganda, on_bag). lib/words.json adds the names per language.
// `also` are extra words the finder answers to: brands, spellings, plurals.
export const aisles = ["greens", "flours", "dry", "oils", "bakery", "meat", "drinks", "pantry", "home"] as const;
export type Aisle = (typeof aisles)[number];

export type Food = { id: string; aisle: Aisle; names?: [string, ...string[]][]; also?: string[] };

export const foods: Food[] = [
  { id: "cassava-leaves", aisle: "greens", names: [["Isombe", "rw", "rn"], ["Sombe", "sw_congo"], ["Pondu", "ln"], ["Kisamvu", "sw"]], also: ["saka saka", "mpondu", "feuilles de manioc", "frozen", "fresh"] },
  { id: "green-bananas", aisle: "greens", names: [["Igitoki", "rw", "rn"], ["Matoke", "uganda"]], also: ["ibitoki", "matooke", "plantain", "fresh"] },
  { id: "cassava-root", aisle: "greens", names: [["Imyumbati", "rw"], ["Muhogo", "sw"], ["Manioc", "fr"]], also: ["yuca", "goya", "frozen"] },
  { id: "sweet-potatoes", aisle: "greens", names: [["Ibijumba", "rw"], ["Kiazi kitamu", "sw"]], also: ["ikijumba", "viazi vitamu", "frozen", "fresh"] },
  { id: "corn", aisle: "greens", names: [["Ibigori", "rw"], ["Mahindi", "sw"]], also: ["maize", "ikigori", "fresh"] },
  { id: "amaranth", aisle: "greens", names: [["Lenga lenga", "congo"], ["Dodo", "rw"], ["Mchicha", "sw"]], also: ["imbwija", "greens", "fresh"] },
  { id: "intoryi", aisle: "greens", names: [["Intoryi", "rw"]], also: ["fresh", "garden egg"] },
  { id: "tomatoes", aisle: "greens", names: [["Inyanya", "rw"], ["Nyanya", "sw"]], also: ["fresh"] },
  { id: "spinach", aisle: "greens" },
  { id: "frozen-beans", aisle: "greens" },

  { id: "cassava-flour", aisle: "flours", names: [["Farine de manioc", "fr"]], also: ["kinazi", "ola ola", "ubugari", "ugali", "fufu", "unga"] },
  { id: "corn-flour", aisle: "flours", names: [["Kaunga", "on_bag"]], also: ["maize flour", "ugali", "ubugari", "unga", "masarepa"] },
  { id: "sorghum-flour", aisle: "flours", names: [["Amasaka", "rw"], ["Mtama", "sw"]], also: ["amakoma", "porridge", "igikoma", "ifu y'amasaka", "akanozo", "karo"] },
  { id: "millet-flour", aisle: "flours", names: [["Uburo", "rw"], ["Ulezi", "sw"]], also: ["finger millet", "porridge", "ifu y'uburo", "akanozo", "karo", "wimbi"] },
  { id: "sosoma", aisle: "flours", also: ["super cereal", "igikoma"] },
  { id: "imvange", aisle: "flours", names: [["Imvange", "rw"]], also: ["akanozo", "ifu y'imvange", "mixed", "porridge"] },
  { id: "wheat-flour", aisle: "flours", names: [["Ingano", "rw"]], also: ["ifu y'ingano", "all purpose", "gold medal", "akanozo"] },
  { id: "fufu", aisle: "flours", also: ["tropiway", "foufou"] },
  { id: "yam-flour", aisle: "flours", also: ["ola ola", "pounded yam", "fufu"] },
  { id: "peanut-flour", aisle: "flours", also: ["utamu", "watamu", "groundnut"] },
  { id: "soy-flour", aisle: "flours", also: ["soja", "saya", "soya"] },
  { id: "baking", aisle: "flours", also: ["baking soda"] },

  { id: "beans", aisle: "dry", names: [["Ibishyimbo", "rw"], ["Maharage", "sw"]], also: ["maharagwe", "haragwe", "red beans", "yellow beans", "pinto beans", "cranberry beans", "haricots"] },
  { id: "peanuts", aisle: "dry", names: [["Ubunyobwa", "rw"], ["Karanga", "sw"]], also: ["groundnuts", "ground peanuts", "peanut paste", "asli", "utamu"] },
  { id: "peas", aisle: "dry", names: [["Amashaza", "rw"]] },
  { id: "rice", aisle: "dry", names: [["Umuceri", "rw"], ["Mchele", "sw"]], also: ["25 lb", "50 lb"] },
  { id: "white-corn", aisle: "dry", also: ["goya"] },
  { id: "pasta", aisle: "dry" },

  { id: "palm-oil", aisle: "oils", names: [["Mawese", "sw"]], also: ["carotino", "huile de palme"] },
  { id: "akabanga", aisle: "oils", also: ["pili pili", "hot", "pepper"] },
  { id: "pilau", aisle: "oils", also: ["spice"] },
  { id: "masala", aisle: "oils", also: ["spice"] },
  { id: "royco", aisle: "oils", also: ["seasoning"] },
  { id: "maggi", aisle: "oils", also: ["seasoning", "cube"] },
  { id: "sazon", aisle: "oils", also: ["seasoning"] },
  { id: "cooking-oil", aisle: "oils", also: ["mazola", "asli", "cooking oil"] },
  { id: "salt", aisle: "oils" },

  { id: "mandazi", aisle: "bakery", names: [["Mandazi", "sw"]], also: ["amandazi", "maandazi", "doughnut", "donut", "bread"] },
  { id: "sambusa", aisle: "bakery", names: [["Sambusa", "sw"]], also: ["samosa", "beef", "veggie", "frozen"] },
  { id: "biscuits", aisle: "bakery", also: ["cookies", "akarabo", "riham", "digestive"] },
  { id: "bhatura", aisle: "bakery", also: ["bread"] },

  { id: "goat", aisle: "meat", names: [["Ihene", "rw"], ["Mbuzi", "sw"]] },
  { id: "chicken", aisle: "meat", names: [["Inkoko", "rw"], ["Kuku", "sw"]] },
  { id: "sardines", aisle: "meat", also: ["fish", "tinned"] },

  { id: "tea", aisle: "drinks", names: [["Icyayi", "rw"], ["Chai", "sw"]], also: ["kericho gold", "ketepa", "tea masala", "black tea"] },
  { id: "ginger-tea", aisle: "drinks", also: ["pocas"] },
  { id: "inyange", aisle: "drinks", also: ["passion fruit", "mango", "rwanda"] },
  { id: "juice", aisle: "drinks" },
  { id: "ginger-beer", aisle: "drinks" },
  { id: "soda", aisle: "drinks", also: ["pop", "coke", "citro"] },

  { id: "nido", aisle: "pantry", also: ["powdered milk"] },
  { id: "blue-band", aisle: "pantry", also: ["margarine"] },
  { id: "yogurt", aisle: "pantry", also: ["yoghurt"] },
  { id: "honey", aisle: "pantry", names: [["Ubuki", "rw"], ["Asali", "sw"]] },
  { id: "tomato-paste", aisle: "pantry", also: ["sorwatom", "sorwatome"] },
  { id: "mayonnaise", aisle: "pantry", also: ["calve"] },
  { id: "cerelac", aisle: "pantry", also: ["baby cereal"] },

  { id: "movit", aisle: "home", also: ["relaxer", "gel"] },
  { id: "glycerine", aisle: "home", also: ["vaseline", "lotion"] },
  { id: "black-soap", aisle: "home" },
  { id: "soap", aisle: "home", also: ["dawn", "ajax", "irish spring"] },
];

/** The painting's width and height; none until it is painted. */
export const picture = (food: Food) => (pictures as Record<string, number[]>)[food.id];

const placeWord: Record<string, Word> = { congo: "place_congo", uganda: "place_uganda", on_bag: "on_bag" };
const own = (food: Food) => (words.foods as Record<string, Partial<Record<Lang, string>>>)[food.id];
const same = (s: string) => plain(s) || s;

/** Every name of a food once, with where it is said, names from home first. */
function namesOf(food: Food) {
  const by = own(food);
  const all = new Map<string, { name: string; from: Set<string> }>();
  const add = (name: string, from: string) => {
    if (!all.has(same(name))) all.set(same(name), { name, from: new Set() });
    all.get(same(name))!.from.add(from);
  };
  for (const [name, ...from] of food.names ?? []) from.forEach((f) => add(name, f));
  for (const { code } of languages) if (code !== "en" && code !== "fr" && by[code]) add(by[code], code);
  for (const code of ["fr", "en"] as const) if (by[code]) add(by[code], code);
  return [...all.values()];
}

/** What to call a food in one language: its name, the line under it, and every other name with where it is said. */
export function called(food: Food, lang: Lang) {
  const by = own(food);
  const all = namesOf(food);
  const mine = by[lang] ?? all.find((n) => n.from.has(lang))?.name;
  const home = all.filter((n) => ![by.en, by.fr, mine].some((x) => x && same(x) === same(n.name))).map((n) => n.name);
  // No word in this language: the names from home come first, never an invented one.
  const name = mine ?? (home.slice(0, 2).join(", ") || by.en!);
  const under = mine && home.length ? home.slice(0, 2).join(", ") : name === by.en ? "" : by.en!;
  return {
    name,
    under,
    home,
    others: all
      .filter((n) => n.name !== name)
      .map((n) => ({ name: n.name, from: [...n.from].map((f) => t(lang, placeWord[f] ?? (`lang_${f}` as Word))).join(", ") })),
  };
}

export function noteOf(food: Food, lang: Lang) {
  const word = `note_${food.id.replaceAll("-", "_")}`;
  return isWord(word) ? t(lang, word) : "";
}

/** What the finder needs to know about each food, small enough to send with the page. */
export type Findable = { id: string; name: string; under: string; art: boolean; called: string[]; also: string[] };
export const findable = (lang: Lang): Findable[] =>
  foods.map((food) => {
    const { name, under } = called(food, lang);
    return { id: food.id, name, under, art: !!picture(food), called: namesOf(food).map((n) => n.name), also: food.also ?? [] };
  });
