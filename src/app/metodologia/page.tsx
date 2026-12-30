import Link from "next/link";
import { DocPage } from "@/components/DocPage";
import { PRICE, RANKING } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Come funziona la classifica",
  description: "Da dove arrivano i prodotti delle classifiche TopDieci e come vengono ordinati.",
  path: "/metodologia",
});

export default function MethodologyPage() {
  return (
    <DocPage title="Come funziona la classifica" path="/metodologia" eyebrow="Trasparenza">
      <h2>Da dove arrivano i prodotti</h2>
      <p>
        Per ogni categoria cerchiamo su Amazon.it, tramite le API ufficiali di Amazon, prodotti nuovi e disponibili con un prezzo
        di almeno {RANKING.minPrice} € e una valutazione media degli acquirenti di almeno {String(RANKING.minRating).replace(".", ",")} stelle su 5.
        Escludiamo risultati sponsorizzati, accessori, ricambi, prodotti di altre categorie e doppioni dello stesso modello.
      </p>
      <h2>Come li ordiniamo</h2>
      <ul>
        <li><strong>Opinioni degli acquirenti</strong> ({Math.round(RANKING.weights.rating * 100)}%): conta di più chi Amazon mette in alto quando ordina i prodotti per valutazione degli acquirenti.</li>
        <li><strong>Popolarità</strong> ({Math.round(RANKING.weights.volume * 100)}%): la posizione nella classifica vendite di Amazon, per premiare i prodotti scelti da molte persone.</li>
        <li><strong>Giudizio della redazione</strong> ({Math.round(RANKING.weights.editorial * 100)}%): pertinenza, reputazione e rapporto qualità-prezzo.</li>
      </ul>
      <p>Al massimo 10 prodotti per categoria. Se i prodotti validi sono meno, la classifica è più corta.</p>
      <h2>Aggiornamenti e prezzi</h2>
      <ul>
        <li>Prezzi e disponibilità si aggiornano due volte al giorno tramite le API di Amazon: un prodotto che non è più disponibile o non rispetta più i requisiti esce dalla classifica.</li>
        <li>Mostriamo un prezzo solo se è stato aggiornato da Amazon nelle ultime {PRICE.maxAgeHours} ore, con data e ora.</li>
        <li>Nessun produttore paga per entrare in classifica e le commissioni di affiliazione non influiscono sull&apos;ordine. <Link href="/affiliazione">Come funzionano i link affiliati</Link>.</li>
      </ul>
    </DocPage>
  );
}
