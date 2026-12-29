// What is on the shelves, from the store's own item list (2026-12-20). No prices: the register holds them.
// Names are from that list. The ones marked (+) were added from the sources in AGENTS.md § Food names.
export const aisles = [
  "Fresh and frozen leaves, roots and vegetables",
  "Flours for ugali, fufu and porridge",
  "Rice, beans and peanuts",
  "Oils, spices and seasoning",
  "Bakery",
  "Meat and fish",
  "Drinks and tea",
  "Dairy and pantry",
  "Hair, body and home",
] as const;

export type ArtName =
  | "leaves" | "bananas" | "root" | "sack" | "beans" | "oil"
  | "sambusa" | "mandazi" | "tea" | "corn" | "peanuts" | "sweetpotato";

export type Food = {
  id: string;
  /** English name. */
  en: string;
  /** What people call it, and in which language or place. */
  names?: { name: string; from: string }[];
  aisle: (typeof aisles)[number];
  /** One short plain line for someone new to it. */
  note?: string;
  /** Extra words the finder should answer to: brands, spellings, plurals. */
  also?: string[];
  art?: ArtName;
};

const [greens, flours, dry, oils, bakery, meat, drinks, pantry, home] = aisles;

export const foods: Food[] = [
  {
    id: "cassava-leaves", en: "Cassava leaves", aisle: greens, art: "leaves",
    names: [
      { name: "Isombe", from: "Kinyarwanda and Kirundi" },
      { name: "Sombe", from: "Swahili in Congo" },
      { name: "Pondu", from: "Lingala" },
      { name: "Kisamvu", from: "Swahili" }, // (+)
    ],
    note: "Pounded, then cooked slowly, often with peanuts or palm oil. We have them fresh and frozen. Always cook them well.",
    also: ["saka saka", "mpondu", "feuilles de manioc", "frozen", "fresh"],
  },
  {
    id: "green-bananas", en: "Green bananas", aisle: greens, art: "bananas",
    names: [
      { name: "Igitoki", from: "Kinyarwanda and Kirundi" },
      { name: "Matoke", from: "Uganda" },
    ],
    note: "Cooking bananas, picked green. Peel them, then steam, boil or stew them until soft.",
    also: ["ibitoki", "matooke", "plantain", "fresh"],
  },
  {
    id: "cassava-root", en: "Cassava root", aisle: greens, art: "root",
    names: [
      { name: "Imyumbati", from: "Kinyarwanda" }, // (+)
      { name: "Muhogo", from: "Swahili" }, // (+)
      { name: "Manioc", from: "French" },
    ],
    note: "A starchy root, kept in the freezer. Boil it until tender, or boil it and then fry it.",
    also: ["yuca", "goya", "frozen"],
  },
  {
    id: "sweet-potatoes", en: "Sweet potatoes", aisle: greens, art: "sweetpotato",
    names: [
      { name: "Ibijumba", from: "Kinyarwanda" }, // (+)
      { name: "Kiazi kitamu", from: "Swahili" }, // (+)
    ],
    note: "Fresh and frozen. Boil or roast them.",
    also: ["ikijumba", "viazi vitamu", "frozen", "fresh"],
  },
  {
    id: "corn", en: "Corn", aisle: greens, art: "corn",
    names: [
      { name: "Ibigori", from: "Kinyarwanda" },
      { name: "Mahindi", from: "Swahili" }, // (+)
    ],
    note: "Corn on the cob. Boil it or roast it over a fire.",
    also: ["maize", "ikigori", "fresh"],
  },
  {
    id: "amaranth", en: "Amaranth leaves", aisle: greens,
    names: [
      { name: "Lenga lenga", from: "Congo" },
      { name: "Dodo", from: "Rwanda" },
      { name: "Mchicha", from: "Swahili" }, // (+)
    ],
    also: ["imbwija", "greens", "fresh"],
  },
  { id: "intoryi", en: "African eggplant", aisle: greens, names: [{ name: "Intoryi", from: "Kinyarwanda" }], also: ["fresh", "garden egg"] },
  { id: "tomatoes", en: "Tomatoes", aisle: greens, names: [{ name: "Inyanya", from: "Kinyarwanda" }, { name: "Nyanya", from: "Swahili" }], also: ["fresh"] }, // both (+)
  { id: "spinach", en: "Frozen spinach", aisle: greens },
  { id: "frozen-beans", en: "Frozen beans", aisle: greens },

  {
    id: "cassava-flour", en: "Cassava flour", aisle: flours, art: "sack",
    names: [{ name: "Farine de manioc", from: "French" }],
    note: "Stirred into hot water until thick, for ugali or fufu. In 2, 5 and 10 kg bags.",
    also: ["kinazi", "ola ola", "ubugari", "ugali", "fufu", "unga"],
  },
  { id: "corn-flour", en: "Corn flour", aisle: flours, names: [{ name: "Kaunga", from: "on the bag" }], also: ["maize flour", "ugali", "ubugari", "unga", "masarepa"] },
  { id: "sorghum-flour", en: "Sorghum flour", aisle: flours, names: [{ name: "Amasaka", from: "Kinyarwanda" }, { name: "Mtama", from: "Swahili" }], also: ["amakoma", "porridge", "igikoma", "ifu y'amasaka", "akanozo", "karo"] }, // mtama (+)
  { id: "millet-flour", en: "Millet flour", aisle: flours, names: [{ name: "Uburo", from: "Kinyarwanda" }, { name: "Ulezi", from: "Swahili" }], also: ["finger millet", "porridge", "ifu y'uburo", "akanozo", "karo", "wimbi"] },
  { id: "sosoma", en: "Sosoma porridge flour", aisle: flours, also: ["super cereal", "igikoma"] },
  { id: "imvange", en: "Composite flour", aisle: flours, names: [{ name: "Imvange", from: "Kinyarwanda" }], also: ["akanozo", "ifu y'imvange", "mixed", "porridge"] },
  { id: "wheat-flour", en: "Wheat flour", aisle: flours, names: [{ name: "Ingano", from: "Kinyarwanda" }], also: ["ifu y'ingano", "all purpose", "gold medal", "akanozo"] },
  { id: "fufu", en: "Plantain fufu", aisle: flours, also: ["tropiway", "foufou"] },
  { id: "yam-flour", en: "Yam flour", aisle: flours, also: ["ola ola", "pounded yam", "fufu"] },
  { id: "peanut-flour", en: "Peanut flour", aisle: flours, also: ["utamu", "watamu", "groundnut"] },
  { id: "soy-flour", en: "Soy flour", aisle: flours, also: ["soja", "saya", "soya"] },
  { id: "baking", en: "Sugar, yeast and baking powder", aisle: flours, also: ["baking soda"] },

  {
    id: "beans", en: "Beans", aisle: dry, art: "beans",
    names: [
      { name: "Ibishyimbo", from: "Kinyarwanda" }, // (+)
      { name: "Maharage", from: "Swahili" }, // (+)
    ],
    note: "Red, yellow, pinto and cranberry beans, up to the 25 lb bag. Soak them overnight and they cook faster.",
    also: ["maharagwe", "haragwe", "red beans", "yellow beans", "pinto beans", "cranberry beans", "haricots"],
  },
  {
    id: "peanuts", en: "Peanuts", aisle: dry, art: "peanuts",
    names: [
      { name: "Ubunyobwa", from: "Kinyarwanda" }, // (+)
      { name: "Karanga", from: "Swahili" }, // (+)
    ],
    note: "Raw, roasted or ground. Ground peanuts thicken a sauce and go well with cassava leaves.",
    also: ["groundnuts", "ground peanuts", "peanut paste", "asli", "utamu"],
  },
  { id: "peas", en: "Green peas", aisle: dry, names: [{ name: "Amashaza", from: "Kinyarwanda" }] },
  { id: "rice", en: "Jasmine rice", aisle: dry, names: [{ name: "Umuceri", from: "Kinyarwanda" }, { name: "Mchele", from: "Swahili" }], also: ["25 lb", "50 lb"] }, // both (+)
  { id: "white-corn", en: "Giant white corn", aisle: dry, also: ["goya"] },
  { id: "pasta", en: "Spaghetti and pasta", aisle: dry },

  {
    id: "palm-oil", en: "Red palm oil", aisle: oils, art: "oil",
    names: [{ name: "Mawese", from: "Swahili" }], // (+)
    note: "Pressed from the fruit of the oil palm. It turns a pot of beans or leaves deep orange.",
    also: ["carotino", "huile de palme"],
  },
  { id: "akabanga", en: "Akabanga chili oil", aisle: oils, also: ["pili pili", "hot", "pepper"] },
  { id: "pilau", en: "Pilau masala", aisle: oils, also: ["spice"] },
  { id: "masala", en: "Chicken, beef and fish masala", aisle: oils, also: ["spice"] },
  { id: "royco", en: "Royco", aisle: oils, also: ["seasoning"] },
  { id: "maggi", en: "Maggi", aisle: oils, also: ["seasoning", "cube"] },
  { id: "sazon", en: "Sazón Goya", aisle: oils, also: ["seasoning"] },
  { id: "cooking-oil", en: "Sunflower, corn, olive and sesame oil", aisle: oils, also: ["mazola", "asli", "cooking oil"] },
  { id: "salt", en: "Salt", aisle: oils },

  {
    id: "mandazi", en: "Fried dough", aisle: bakery, art: "mandazi",
    names: [{ name: "Mandazi", from: "Swahili" }],
    note: "Soft, lightly sweet and good with tea. Small and big.",
    also: ["amandazi", "maandazi", "doughnut", "donut", "bread"],
  },
  {
    id: "sambusa", en: "Savory stuffed pastry", aisle: bakery, art: "sambusa",
    names: [{ name: "Sambusa", from: "Swahili" }],
    note: "Thin, crisp pastry folded around beef or vegetables. In the freezer.",
    also: ["samosa", "beef", "veggie", "frozen"],
  },
  { id: "biscuits", en: "Parle-G and Maria biscuits", aisle: bakery, also: ["cookies", "akarabo", "riham", "digestive"] },
  { id: "bhatura", en: "Bhatura", aisle: bakery, also: ["bread"] },

  { id: "goat", en: "Goat meat", aisle: meat, names: [{ name: "Ihene", from: "Kinyarwanda" }, { name: "Mbuzi", from: "Swahili" }] }, // mbuzi (+)
  { id: "chicken", en: "Whole chicken", aisle: meat, names: [{ name: "Inkoko", from: "Kinyarwanda" }, { name: "Kuku", from: "Swahili" }] }, // both (+)
  { id: "sardines", en: "Geisha and Goya sardines", aisle: meat, also: ["fish", "tinned"] },

  {
    id: "tea", en: "Tea", aisle: drinks, art: "tea",
    names: [{ name: "Icyayi", from: "Kinyarwanda" }, { name: "Chai", from: "Swahili" }], // both (+)
    note: "Kenyan black tea, loose or in bags. Simmer it with milk and sugar, and tea masala if you like.",
    also: ["kericho gold", "ketepa", "tea masala", "black tea"],
  },
  { id: "ginger-tea", en: "Honey ginger tea", aisle: drinks, also: ["pocas"] },
  { id: "inyange", en: "Inyange and Agashya juice", aisle: drinks, also: ["passion fruit", "mango", "rwanda"] },
  { id: "juice", en: "Passion fruit, mango and guava juice", aisle: drinks },
  { id: "ginger-beer", en: "Jamaican ginger beer", aisle: drinks },
  { id: "soda", en: "Fanta, Coca-Cola and Sprite", aisle: drinks, also: ["pop", "coke", "citro"] },

  { id: "nido", en: "Nido milk powder", aisle: pantry, also: ["powdered milk"] },
  { id: "blue-band", en: "Blue Band", aisle: pantry, also: ["margarine"] },
  { id: "yogurt", en: "Yogurt, milk and buttermilk", aisle: pantry, also: ["yoghurt"] },
  { id: "honey", en: "Honey", aisle: pantry, names: [{ name: "Ubuki", from: "Kinyarwanda" }, { name: "Asali", from: "Swahili" }] }, // both (+)
  { id: "tomato-paste", en: "Tomato paste", aisle: pantry, also: ["sorwatom", "sorwatome"] },
  { id: "mayonnaise", en: "Mayonnaise", aisle: pantry, also: ["calve"] },
  { id: "cerelac", en: "Cerelac", aisle: pantry, also: ["baby cereal"] },

  { id: "movit", en: "Movit hair care", aisle: home, also: ["relaxer", "gel"] },
  { id: "glycerine", en: "Glycerine and petroleum jelly", aisle: home, also: ["vaseline", "lotion"] },
  { id: "black-soap", en: "African black soap", aisle: home },
  { id: "soap", en: "Dettol, Zote and dish soap", aisle: home, also: ["dawn", "ajax", "irish spring"] },
];

/** Lower case, no accents, no punctuation: "Sazón" and "sazon" are the same word. */
export function plain(s: string) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** True when a and b differ by at most one letter added, dropped or changed. */
function nearly(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

const index = foods.map((food) => {
  const called = [food.en, ...(food.names ?? []).map((n) => n.name)].map(plain);
  const all = [...called, ...(food.also ?? []).map(plain)];
  return { food, called, all, words: all.flatMap((n) => n.split(" ")) };
});

/** Foods for whatever the visitor typed, best match first. */
export function findFoods(query: string): Food[] {
  const q = plain(query);
  if (!q) return [];
  const words = q.split(" ");
  const hits = index
    .map((e) => {
      const score = e.called.includes(q) ? 0
        : e.all.includes(q) ? 1
        : e.called.some((n) => n.startsWith(q)) ? 2
        : words.every((w) => e.words.some((x) => x.startsWith(w))) ? 3
        : q.length > 2 && e.all.some((n) => n.includes(q)) ? 4
        : -1;
      return { food: e.food, score };
    })
    .filter((h) => h.score >= 0)
    .sort((a, b) => a.score - b.score);
  if (hits.length) return hits.map((h) => h.food);
  // Spellings travel. One letter out still finds it.
  return index
    .filter((e) => words.every((w) => e.words.some((x) => (w.length > 4 ? nearly(w, x) : w === x))))
    .map((e) => e.food);
}
