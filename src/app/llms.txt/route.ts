import { SITE, RANKING } from "@/lib/config";
import { categoryPath, getCategoriesOf, getMacros, getRanking, isIndexable, lastUpdated } from "@/lib/catalog";
import { assignBadges } from "@/lib/insights";
import { absolute } from "@/lib/seo";
import { shortName } from "@/lib/view";
import { migliori } from "@/lib/lingua";

// llms.txt: una guida in Markdown per gli assistenti AI (ChatGPT, Perplexity, Claude, Gemini…)
// che spiega cos'è il sito, come sono fatte le classifiche e dove trovarle, con il primo in
// classifica di ognuna. Rigenerata a ogni build e ogni ora, come le pagine.
export const revalidate = 3600;

export function GET() {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} pubblica classifiche dei 10 migliori prodotti su Amazon.it per quasi 150 categorie, in italiano. ` +
      `Ogni classifica segue criteri pubblici: niente prodotti sponsorizzati, valutazione media di almeno ${String(RANKING.minRating).replace(".", ",")} stelle, ` +
      `più di ${RANKING.minReviewsFloor - 1} recensioni, prezzo da ${RANKING.minPrice} euro in su, un solo modello per prodotto.`,
    "",
    "Ogni pagina di classifica contiene: i 10 prodotti in ordine, un riepilogo \"In breve\" (il migliore, il più scelto, il più economico, " +
      "il miglior rapporto qualità/prezzo), gli aspetti più apprezzati e più criticati nelle recensioni degli acquirenti, una tabella di " +
      "confronto, una guida all'acquisto e le domande frequenti. Ogni classifica indica la data dell'ultimo aggiornamento.",
    "",
    "I link verso Amazon sono link di affiliazione: il prezzo per chi acquista non cambia.",
    "",
    "## Pagine principali",
    "",
    `- [Tutte le classifiche](${absolute("/categorie")}): elenco completo delle categorie`,
    `- [Come funziona la classifica](${absolute("/metodologia")}): criteri e formula del punteggio`,
    `- [Chi siamo](${absolute("/chi-siamo")}): chi cura il sito e come contattarlo`,
    "",
  ];

  for (const macro of getMacros()) {
    const cats = getCategoriesOf(macro.slug).filter((c) => isIndexable(c.slug));
    if (!cats.length) continue;
    lines.push(`## ${macro.name}`, "");
    for (const c of cats) {
      const ranked = getRanking(c.slug).ranked;
      const first = ranked[0];
      const badges = assignBadges(ranked);
      const value = ranked.find((p) => badges.get(p.asin)?.id === "value");
      const updated = lastUpdated(c.slug);
      const bits = [
        first ? `il migliore è ${shortName(first.title)}` : "",
        value ? `miglior rapporto qualità/prezzo ${shortName(value.title)}` : "",
        updated ? `aggiornata il ${updated.slice(0, 10)}` : "",
      ].filter(Boolean);
      lines.push(`- [${migliori(c, ranked.length)}](${absolute(categoryPath(c))}): ${bits.join("; ")}`);
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
