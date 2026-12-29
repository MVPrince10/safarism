import type { Findable } from "./foods";

/** Lower case, no accents, no punctuation: "Sazón" and "sazon" are the same word. */
export function plain(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ŋ/g, "ng").replace(/[^a-z0-9]+/g, " ").trim();
}

/** True when a and b differ by at most one letter added, dropped or changed. */
function nearly(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

/** Foods for whatever the visitor typed, best match first. */
export function findFoods(query: string, foods: Findable[]): Findable[] {
  const q = plain(query);
  if (!q) return [];
  const words = q.split(" ");
  const index = foods.map((food) => {
    const names = food.called.map(plain);
    const all = [...names, ...food.also.map(plain)];
    return { food, names, all, words: all.flatMap((n) => n.split(" ")) };
  });
  const hits = index
    .map((e) => {
      const score = e.names.includes(q) ? 0
        : e.all.includes(q) ? 1
        : e.names.some((n) => n.startsWith(q)) ? 2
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
