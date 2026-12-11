import type { Category } from "./types";

// Accordi grammaticali per titoli, H1, meta description e dati strutturati.
// "I 10 migliori friggitrici" è un errore che un lettore italiano nota subito (e Google mostra nel titolo):
// qui si decide articolo e preposizione in base al genere del primo sostantivo della categoria.

/** Categorie il cui nome (al plurale) è femminile: "le friggitrici", "le smart TV", "le cyclette". */
const FEMMINILI = new Set([
  // tecnologia
  "cuffie-wireless", "smart-tv", "soundbar", "fotocamere-mirrorless", "action-cam", "power-station", "cuffie-conduzione-ossea",
  // informatica
  "tastiere-meccaniche", "webcam", "stampanti-multifunzione",
  // casa
  "videocamere-sicurezza", "stufette-elettriche", "lavapavimenti", "serrature-smart", "lampade-antizanzare", "lampadine-smart",
  // cucina
  "friggitrici-ad-aria", "macchine-caffe-superautomatiche", "macchine-caffe-espresso", "impastatrici-planetarie",
  "macchine-caffe-capsule", "macchine-sottovuoto", "macchine-pasta-fresca", "affettatrici", "piastre-grill", "macchine-pane",
  // sport
  "cyclette", "borracce-termiche", "biciclette-elettriche", "pistole-massaggio", "racchette-padel", "tende-campeggio",
  // auto e moto
  "dashcam",
  // giardino e fai-da-te
  "smerigliatrici", "idropulitrici", "valigette-utensili", "livelle-laser", "piscine-fuori-terra", "motoseghe",
  // bellezza
  "piastre-capelli", "spazzole-viso", "bilance-smart",
  // ufficio
  "sedie-ergonomiche", "scrivanie-regolabili", "lampade-scrivania", "etichettatrici", "cuffie-ufficio",
  // gaming
  "console-portatili", "cuffie-gaming", "tastiere-gaming", "sedie-gaming",
  // animali
  "fontanelle-gatti", "tosatrici-animali", "cucce-cani", "telecamere-animali",
  // bambini
  "culle-co-sleeping", "biciclette-bambini",
]);

/**
 * Nome da usare dopo "migliori" quando quello della categoria non regge il plurale
 * (es. "Illuminazione smart" è un singolare collettivo: "le 10 migliori illuminazione smart" non è italiano).
 */
const NOME_PLURALE: Record<string, string> = {
  "lampadine-smart": "Lampadine e luci smart",
};

/** Abbassa solo l'iniziale, lasciando intatte sigle e marchi: "Smart TV" → "smart TV", "SSD esterni" resta tale. */
export function minuscola(name: string): string {
  const first = name.split(/[\s-]/)[0] ?? "";
  if (first.length > 1 && first === first.toUpperCase()) return name;
  return name.charAt(0).toLowerCase() + name.slice(1);
}

export const isFemminile = (c: Pick<Category, "slug">) => FEMMINILI.has(c.slug);

/** Nome della categoria in minuscolo, nella forma plurale adatta ai titoli. */
export const nomePlurale = (c: Pick<Category, "slug" | "name">) => minuscola(NOME_PLURALE[c.slug] ?? c.name);

/** "I 10 migliori monitor" / "Le 10 migliori friggitrici ad aria". Senza numero: "I migliori monitor". */
export function migliori(c: Pick<Category, "slug" | "name">, n?: number): string {
  const art = isFemminile(c) ? "Le" : "I";
  return `${art}${n ? ` ${n}` : ""} migliori ${nomePlurale(c)}`;
}

/** "dei 10 migliori monitor" / "delle 10 migliori friggitrici ad aria". */
export function deiMigliori(c: Pick<Category, "slug" | "name">, n?: number): string {
  const prep = isFemminile(c) ? "delle" : "dei";
  return `${prep}${n ? ` ${n}` : ""} migliori ${nomePlurale(c)}`;
}
