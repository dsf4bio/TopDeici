// Filtri di pertinenza per i prodotti trovati con la ricerca Amazon (scripts/popola-amazon.ts).
// La ricerca di Amazon restituisce anche ricambi, accessori e prodotti di altre categorie:
// qui si tengono solo i titoli che parlano davvero del prodotto della categoria.

import type { Category } from "./types";

const STOP = new Set(["a", "al", "da", "di", "del", "della", "e", "il", "la", "le", "lo", "i", "gli", "per", "con", "in", "su", "un", "una"]);

export const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();

/** Radice grossolana per l'italiano: "friggitrice" e "friggitrici" diventano "friggitric". */
const stem = (w: string) => (w.length >= 4 ? w.replace(/[aeio]$/, "") : w);

const terms = (phrase: string) => norm(phrase).split(" ").filter((w) => w && !STOP.has(w)).map(stem);

/** Posizione (in parole) della prima parola del titolo che inizia con la radice, o -1. Le radici corte vanno a parola intera. */
function position(words: string[], t: string): number {
  return words.findIndex((w) => (t.length < 4 ? w === t || stem(w) === t : w.startsWith(t)));
}

// Parole che, se vengono prima del nome del prodotto, indicano un accessorio o un ricambio
// ("Filtri di ricambio per lettiera…", "Cinturino Garmin…", "Set di 4 contenitori per Ninja…").
const ACCESSORY = [
  "ricambi", "ricambio", "filtr", "sacchett", "custodi", "cover", "cinturin", "piedin", "bobin", "salviett", "deodorant",
  "pellicol", "protezion", "cavo", "cavi", "cavett", "tapp", "guarnizion", "prolung", "alimentator", "staff", "coperch",
  "contenitor", "vas", "cuscinett", "distanzial", "ventol", "tappetin", "lam", "punt", "disch", "disco", "cart",
  "abrasiv", "puleggi", "leash", "organizer", "copertur", "supporto", "adattator", "kit pulizi", "set copertur",
  "bombol", "cilindr", "ricarich", "cinghi", "strap", "correa", "bors", "gomm", "copertone", "camera aria", "parafang",
  "lucchett", "telo", "manubri",
];

/**
 * true se il titolo è pertinente alla categoria:
 * - contiene le parole chiave (category.match: basta una delle alternative, ciascuna con tutte le sue parole;
 *   senza match si usa la query: tutte le parole se sono una o due, tutte meno una se sono di più);
 * - non contiene parole escluse (category.exclude);
 * - nessuna parola da accessorio viene prima del nome del prodotto.
 */
export function pertinent(title: string, category: Pick<Category, "name" | "query" | "match" | "exclude">): boolean {
  const words = norm(title).split(" ");
  const text = ` ${words.join(" ")} `;
  if ((category.exclude ?? []).some((x) => text.includes(` ${norm(x)}`))) return false;

  let first = -1;
  const alternatives = category.match?.length ? category.match : [category.query ?? category.name];
  const ok = alternatives.some((alt) => {
    const t = terms(alt);
    const pos = t.map((x) => position(words, x));
    const found = pos.filter((p) => p >= 0);
    const needed = category.match?.length || t.length <= 2 ? t.length : t.length - 1;
    if (found.length < needed) return false;
    first = Math.min(...found);
    return true;
  });
  if (!ok) return false;

  return !ACCESSORY.some((a) => {
    const t = a.split(" ").map(stem);
    const p = position(words, t[0]!);
    // "con borsa inclusa", "con custodia": è una dotazione, non un accessorio venduto da solo.
    if (p > 0 && words[p - 1] === "con") return false;
    return p >= 0 && p < first && t.every((x) => position(words, x) >= 0);
  });
}

/** Chiave per riconoscere le varianti dello stesso modello (colore, taglia, memoria): marca + prime parole del nome. */
export function modelKey(title: string, brand: string): string {
  const b = new Set(norm(brand).split(" "));
  const words = norm(title).split(" ").filter((w) => !b.has(w) && !STOP.has(w));
  return `${norm(brand)}|${words.slice(0, 4).join(" ")}`;
}
