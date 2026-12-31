// Testi brevi per le schede prodotto, ricavati dai punti elenco di Amazon.
// I punti elenco hanno spesso la forma "TITOLETTO – spiegazione" o "【Titoletto】spiegazione":
// il titoletto diventa un vantaggio da una riga, la spiegazione la mezza descrizione.

/** Maiuscole tutte uguali ("POTENZA STEREO") diventano una frase normale ("Potenza stereo"). */
function sentenceCase(s: string): string {
  const letters = s.replace(/[^\p{L}]/gu, "");
  if (letters.length < 4) return s;
  const upper = letters.replace(/[^\p{Lu}]/gu, "").length;
  if (upper / letters.length < 0.8) return s;
  const lower = s.toLocaleLowerCase("it");
  return lower.charAt(0).toLocaleUpperCase("it") + lower.slice(1);
}

// NFKC trasforma i caratteri "decorativi" (𝐓𝐞𝐜𝐧𝐨𝐥𝐨𝐠𝐢𝐚) in lettere normali; si aggiunge lo spazio dopo un punto attaccato.
const clean = (s: string) =>
  s.normalize("NFKC").replace(/\s+/g, " ").replace(/\.(?=\p{Lu})/gu, ". ").replace(/^[\s\-–—•✓✔︎*·:]+/, "").trim();

const capitalize = (s: string) => s.charAt(0).toLocaleUpperCase("it") + s.slice(1);
const isUpper = (s: string) => {
  const letters = s.replace(/[^\p{L}]/gu, "");
  return letters.length >= 4 && letters.replace(/[^\p{Lu}]/gu, "").length / letters.length >= 0.8;
};

/** Divide un punto elenco in titoletto (se c'è) e spiegazione. */
export function splitFeature(feature: string): { head?: string; body: string } {
  const f = clean(feature);
  const bracket = f.match(/^[【[]([^】\]]{3,60})[】\]]\s*[:\-–—]?\s*(.*)$/u);
  if (bracket) return { head: sentenceCase(clean(bracket[1]!)), body: clean(bracket[2] ?? "") };
  const sep = f.match(/^(.{3,80}?)\s*(?:\s[–—-]\s|:\s|\s[–—]|[–—]\s)\s*(.+)$/u);
  if (sep) {
    const head = clean(sep[1]!);
    // Un titoletto vero è breve: al massimo 8 parole (12 se è tutto in maiuscolo, come fanno molti venditori).
    if (head.split(" ").length <= (isUpper(head) ? 12 : 8)) return { head: sentenceCase(head), body: clean(sep[2]!) };
  }
  return { body: sentenceCase(f) };
}

/** Prima frase (o primo pezzo) di un testo, per un vantaggio su una riga. */
function firstClause(s: string): string {
  const m = s.match(/^(.{12,90}?)([.;!?])(\s|$)/u);
  // Il punto interrogativo resta: serve a riconoscere (e scartare) le domande.
  return (m ? m[1]! + (m[2] === "?" ? "?" : "") : s).trim();
}

const GENERIC = /^(contenuto( della confezione)?|cosa (ricevi|ottieni|c'è nella scatola)|nella confezione|in dotazione|garanzia|servizio clienti|assistenza|note?|attenzione|specifiche|dettagli)\b[\s.:]*$/iu;

/** Tre vantaggi brevi (uno per riga) e una mezza descrizione presa da un punto elenco non usato per i vantaggi. */
export function cardTexts(features: string[], max = 3): { benefits: string[]; blurb?: string } {
  const benefits: string[] = [];
  const used = new Set<number>();
  features.forEach((f, i) => {
    if (benefits.length === max) return;
    const { head, body } = splitFeature(f);
    const text = capitalize(head ?? firstClause(body));
    // Le domande di marketing ("Utilizzi ancora…?") e i titoletti generici ("Contenuto", "Garanzia") non sono vantaggi.
    if (!text || text.endsWith("?") || GENERIC.test(text)) return;
    if (benefits.some((o) => o.toLowerCase() === text.toLowerCase())) return;
    benefits.push(text);
    used.add(i);
  });
  // Per la descrizione si preferisce un punto elenco che non comincia con una domanda.
  const unused = features.map((_, i) => i).filter((i) => !used.has(i));
  const rest = unused.find((i) => !firstClause(splitFeature(features[i]!).body).endsWith("?")) ?? unused[0] ?? -1;
  const source = features[rest >= 0 ? rest : 0];
  const body = source ? splitFeature(source).body.replace(/\?$/, "") : "";
  return { benefits, blurb: body ? capitalize(body) : undefined };
}

export const benefitsOf = (features: string[], max = 3) => cardTexts(features, max).benefits;

/** Mezza descrizione da sola (vedi cardTexts). */
export const blurbOf = (features: string[]) => cardTexts(features).blurb;

/** Titolo esplicativo: la parte prima di " | " (il resto dei titoli Amazon è un elenco di parole chiave). */
export function shortTitle(title: string): string {
  const main = title.split(/\s[|｜]\s/u)[0]!.trim();
  return main.length >= 20 ? main : title;
}

/** Descrizione per la finestra di dettaglio: le spiegazioni dei punti elenco, fino a circa `max` caratteri. */
export function descriptionOf(features: string[], max = 420, skip: string[] = []): string | undefined {
  let out = "";
  const already = skip.map((s) => s.toLowerCase().replace(/[.…]+$/, ""));
  for (const f of features) {
    const body = splitFeature(f).body.replace(/\s+/g, " ").trim();
    if (!body || firstClause(body).endsWith("?")) continue;
    // Niente testi già mostrati come vantaggi.
    if (already.some((a) => a.length > 12 && body.toLowerCase().startsWith(a))) continue;
    const sentence = capitalize(/[.!]$/.test(body) ? body : body + ".");
    if (out && out.length + sentence.length + 1 > max) break;
    out = out ? `${out} ${sentence}` : sentence;
    if (out.length >= max) break;
  }
  if (!out) return undefined;
  if (out.length <= max) return out;
  const cut = out.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s]+$/, "") + "…";
}
