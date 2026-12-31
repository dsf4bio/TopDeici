import { cardTexts, descriptionOf, shortTitle } from "./testi";
import { productUrl } from "./affiliate";
import { displayablePrice, formatDate, formatInt, formatRating, formatSpec } from "./format";
import { dealOf, opinionsOf, priceNote, type Badge, type Deal, type Opinions, type PriceNote } from "./insights";
import type { Category, RankedProduct } from "./types";

/** Dati già pronti per l'interfaccia: serializzabili, così passano anche ai componenti client. */
export type CardModel = {
  asin: string;
  position: number;
  score: number;
  title: string;
  brand: string;
  model?: string;
  image?: string;
  href: string;
  rating?: { average: number; text: string; count: number; countText: string; checked: string };
  price?: { value: number; text: string; at: string };
  specs: { key: string; label: string; value: string }[];
  features: string[];
  /** Titolo esplicativo per la scheda (senza l'elenco di parole chiave dei titoli Amazon). */
  shortTitle: string;
  /** Tre vantaggi brevi, uno per riga. */
  benefits: string[];
  /** Mezza descrizione (due righe sulla scheda). */
  blurb?: string;
  /** Fino a 5 vantaggi brevi per la finestra di dettaglio. */
  highlights: string[];
  /** Descrizione più lunga per la finestra di dettaglio. */
  description?: string;
  strengths: string[];
  weaknesses: string[];
  breakdown: { adjusted: string; rating: number; volume: number; editorial: number };
  /** "Il migliore per…": etichetta calcolata dai dati della classifica. */
  badge?: Badge;
  /** Aspetti citati nelle recensioni (positivi, contrastanti, negativi). */
  opinions?: Opinions;
  /** Confronto con lo storico dei prezzi. */
  priceNote?: PriceNote;
  deal?: Deal;
};

export function toCardModel(p: RankedProduct, category: Category, now = new Date(), badge?: Badge): CardModel {
  const price = displayablePrice(p, now);
  return {
    asin: p.asin,
    position: p.position,
    score: p.score,
    title: p.title,
    brand: p.brand,
    model: p.model,
    image: p.image,
    href: productUrl(p, category.macro),
    // Stelle e recensioni si mostrano solo se arrivano dalle API Amazon; quelle rilevate a mano servono solo alla classifica.
    rating: p.rating?.source === "api" ? {
      average: p.rating.average,
      text: formatRating(p.rating.average),
      count: p.rating.count,
      countText: formatInt(p.rating.count),
      checked: formatDate(p.rating.checkedAt),
    } : undefined,
    price: price && { value: p.price!.value, ...price },
    specs: category.specs.map((s) => ({ key: s.key, label: s.label, value: formatSpec(p.specs?.[s.key], s.unit) })),
    features: (p.features ?? []).map((f) => (f.length > 180 ? f.slice(0, 177).trimEnd() + "…" : f)).slice(0, 5),
    shortTitle: shortTitle(p.title),
    ...cardTexts(p.features ?? []),
    highlights: cardTexts(p.features ?? [], 5).benefits,
    description: descriptionOf(p.features ?? [], 420, cardTexts(p.features ?? [], 5).benefits),
    strengths: (p.strengths ?? []).slice(0, 4),
    weaknesses: (p.weaknesses ?? []).slice(0, 3),
    breakdown: {
      adjusted: p.breakdown.adjustedRating !== undefined ? formatRating(p.breakdown.adjustedRating) : "—",
      rating: Math.round(p.breakdown.ratingPart * 100),
      volume: Math.round(p.breakdown.volumePart * 100),
      editorial: Math.round(p.breakdown.editorialPart * 100),
    },
    ...(badge ? { badge } : {}),
    ...(opinionsOf(p, now) ? { opinions: opinionsOf(p, now) } : {}),
    ...(price && priceNote(p, now) ? { priceNote: priceNote(p, now) } : {}),
    ...(price && dealOf(p, now) ? { deal: dealOf(p, now) } : {}),
  };
}

/**
 * Nome breve di un prodotto per riepiloghi e link: il titolo Amazon fino al primo separatore
 * (virgola, trattino, barra, parentesi), con almeno 3 parole e al massimo circa 48 caratteri.
 */
export function shortName(title: string): string {
  const clean = title.replace(/\s+/g, " ").trim();
  const words = clean.split(" ");
  let out = "";
  for (const w of words) {
    // Un trattino isolato o una parentesi aperta chiudono il nome (se ci sono già 3 parole).
    if ((w === "-" || w === "–" || /^[(\[]/.test(w)) && out.split(" ").length >= 3) break;
    const next = out ? `${out} ${w}` : w;
    const n = next.split(" ").length;
    if (next.length > 48 && n > 3) break;
    out = next;
    // Una virgola o una barra dopo la terza parola chiudono il nome, tenendo la parola stessa.
    if (/[,|]$/.test(w) && n >= 3) break;
  }
  // Niente parole tronche in coda ("con", "per", "da"...); i numeri restano: spesso sono il modello.
  const tail = /\s+(?:per|con|in|da|di|del|della|dei|a|al|e|ed|senza|su|x)$/i;
  out = out.replace(/[\s,;:|.\-–(\[]+$/, "");
  while (tail.test(out) && out.split(" ").length > 2) out = out.replace(tail, "").replace(/[\s,;:|\-–(\[]+$/, "");
  return out;
}
