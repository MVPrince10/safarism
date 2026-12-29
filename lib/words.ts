import words from "./words.json";

// Every word on the site, in every language: lib/words.json, exactly as the word list came.
// A correction from the family goes into that file and nowhere else.
export type Lang = keyof typeof words.strings.call;
export type Word = keyof typeof words.strings;

export const languages = words.languages as { code: Lang; name: string }[];

export function t(lang: Lang, word: Word, fill: Record<string, string | number> = {}) {
  return Object.entries(fill).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), words.strings[word][lang]);
}

export const isWord = (w: string): w is Word => w in words.strings;

/** The address of a page in one language. English has none of its own: it keeps the old addresses. */
export const href = (lang: Lang, path = "") => "/" + [lang === "en" ? "" : lang, path].filter(Boolean).join("/");

/** "09:30" the way this language writes it in the word list: "9:30 am", or "9 h 30" in French. The time never breaks across lines. */
export function clockTime(lang: Lang, time: string) {
  const [h, m] = time.split(":");
  if (lang === "fr") return `${Number(h)}\u00a0h${m === "00" ? "" : `\u00a0${m}`}`;
  return `${Number(h) % 12 || 12}:${m}\u00a0${Number(h) < 12 ? "am" : "pm"}`;
}
