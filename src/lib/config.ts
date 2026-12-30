// Parametri centrali del sito. Le soglie di classifica sono qui, in un solo posto,
// e vengono mostrate anche nella pagina /metodologia.

export const SITE = {
  name: "TopDieci",
  domain: "topdieci.click",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://topdieci.click").replace(/\/$/, ""),
  locale: "it_IT",
  description:
    "I 10 migliori prodotti su Amazon.it per ogni categoria: quasi 150 classifiche in italiano, aggiornate con regolarità.",
  contactEmail: "info@dsfabio.com",
  /** Titolare del sito (persona fisica, senza partita IVA). */
  owner: "Fabio Dos Santos",
};

export const RANKING = {
  /** Prezzo minimo per entrare in classifica, in euro. */
  minPrice: 25,
  /** Valutazione media minima (inclusa). */
  minRating: 4.4,
  /**
   * true: entrano in classifica solo prodotti con stelle e numero di recensioni verificati (dalle API o dalla redazione),
   * come promette il sito. I soli segnali delle API ("almeno 4 stelle", senza numero di recensioni) non bastano.
   */
  requireVerifiedRating: true,
  /** Recensioni minime: più di 100. */
  minReviewsFloor: 101,
  /** Soglia relativa: almeno questa frazione della mediana delle recensioni dei candidati. */
  minReviewsShareOfMedian: 0,
  /** Dati di valutazione più vecchi di così escludono il prodotto finché non vengono riverificati. */
  maxDataAgeDays: 90,
  /** Pesi del punteggio finale (somma 1). */
  weights: { rating: 0.55, volume: 0.3, editorial: 0.15 },
  /** Posizioni in classifica. */
  size: 10,
  /** Sotto questo numero di prodotti idonei la pagina resta fuori dall'indice di Google. */
  minProductsToIndex: 3,
};

export const PRICE = {
  /** Un prezzo si mostra solo se arriva dalle API Amazon ed è stato verificato entro queste ore. */
  maxAgeHours: 24,
};

/** Ogni quanto Next.js rigenera le pagine (secondi). Se lo cambi, aggiorna anche "export const revalidate" nelle pagine in src/app. */
export const REVALIDATE_SECONDS = 3600;
