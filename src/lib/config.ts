// Parametri centrali del sito. Le soglie di classifica sono qui, in un solo posto,
// e vengono mostrate anche nella pagina /metodologia.

export const SITE = {
  name: "TopDieci",
  domain: "topdieci.click",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://topdieci.click").replace(/\/$/, ""),
  locale: "it_IT",
  description:
    "I 10 migliori prodotti su Amazon.it per ogni categoria: oltre 180 classifiche in italiano, aggiornate con regolarità.",
  contactEmail: "info@dsfabio.com",
  /** Titolare del sito (persona fisica, senza partita IVA). */
  owner: "Fabio Dos Santos",
};

/**
 * Google Analytics, solo sul sito pubblicato: in sviluppo e nelle anteprime non c'è nemmeno il banner.
 * È la statistica contenuta nel tag GTM-542PZFMX, caricata da Consenso.tsx solo dopo il consenso.
 */
export const ANALYTICS_ID = process.env.VERCEL_ENV === "production" ? "G-YPD2FN3H5V" : null;

export const RANKING = {
  /** Prezzo minimo per entrare in classifica, in euro. */
  minPrice: 25,
  /** Valutazione media minima (inclusa): 4 stelle, lo stesso filtro che usano le API Amazon. */
  minRating: 4,
  /**
   * false: bastano i segnali delle API Amazon (almeno 4 stelle, ordine per recensioni, classifica vendite).
   * true: entrerebbero solo prodotti con stelle e numero di recensioni verificati uno per uno.
   */
  requireVerifiedRating: false,
  /** Recensioni minime per i prodotti con numero di recensioni noto: nessuna soglia (il sito non promette un numero). */
  minReviewsFloor: 0,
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
