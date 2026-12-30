// Tipi condivisi da pagine, script e sistema di classificazione.

export type MacroCategory = {
  slug: string;
  name: string;
  /** Una riga che descrive la macro-categoria. */
  tagline: string;
  /** Codice breve mostrato nell'interfaccia (es. "TEC"). */
  code: string;
  /** Reparto Amazon.it predefinito per le ricerche (SearchIndex). */
  searchIndex: string;
};

/** Una caratteristica tecnica confrontabile dentro una categoria. */
export type SpecField = {
  key: string;
  label: string;
  /** Unità mostrata dopo il valore, se serve (es. "W", "L"). */
  unit?: string;
};

export type Category = {
  slug: string;
  macro: string;
  name: string;
  /** Descrizione breve, originale, usata in elenchi e meta description. */
  summary: string;
  specs: SpecField[];
  /** Soglia minima di recensioni per questa categoria; se assente si usa quella automatica. */
  minReviews?: number;
  /** Parole chiave per la ricerca su Amazon (se assente si usa il nome). */
  query?: string;
  /** Reparto Amazon in cui cercare (SearchIndex); se assente si usa quello dell'area. */
  searchIndex?: string;
  /** Parole che il titolo deve contenere per essere pertinente (basta una alternativa). Se assente si usa la query. */
  match?: string[];
  /** Parole che rendono un titolo non pertinente (es. "copripiumino" per i piumoni). */
  exclude?: string[];
};

/** Contenuto editoriale completo di una categoria (guida all'acquisto). */
export type CategoryGuide = {
  slug: string;
  /** Data dell'ultima revisione del testo (AAAA-MM-GG). */
  reviewedAt: string;
  intro: string[];
  types: { name: string; text: string }[];
  considerations: { name: string; text: string }[];
  buyingGuide: { profile: string; text: string }[];
  faq: { q: string; a: string }[];
};

export type DataSource = "api" | "manual";

export type Product = {
  asin: string;
  category: string;
  title: string;
  brand: string;
  model?: string;
  /** URL immagine fornito da Amazon (non va scaricato né ospitato altrove). */
  image?: string;
  price?: {
    value: number;
    currency: "EUR";
    /** ISO 8601 */
    checkedAt: string;
    source: DataSource;
  };
  rating?: {
    average: number;
    count: number;
    /** ISO 8601 */
    checkedAt: string;
    source: DataSource;
  };
  /**
   * Segnali forniti dalle API Amazon (SearchItems), usati quando la redazione non ha inserito
   * valutazione e numero di recensioni: Amazon non li espone via API.
   */
  amazon?: {
    /** Valutazione minima garantita dal filtro di ricerca Amazon (minReviewsRating). */
    minStars: number;
    /** Posizione del prodotto nella ricerca Amazon ordinata per media delle recensioni (1 = migliore). */
    reviewSortRank: number;
    /** Posizione nella classifica vendite di Amazon (più basso = più venduto), se disponibile. */
    salesRank?: number;
    /** ISO 8601 */
    checkedAt: string;
  };
  /** Posizione scelta dalla redazione (1 = migliore), usata quando non ci sono stelle né dati API. */
  editorialRank?: number;
  /** Link Amazon originale, se diverso da amazon.it/dp/ASIN (es. link corti amzn.to di SiteStripe). */
  url?: string;
  /** Caratteristiche principali (da Amazon o scritte dalla redazione). */
  features?: string[];
  specs?: Record<string, string | number | boolean>;
  strengths?: string[];
  weaknesses?: string[];
  /**
   * Prezzi rilevati dalle API Amazon nel tempo (uno al giorno al massimo), per lo storico prezzi
   * e la pagina offerte. Si mostrano solo se il prezzo attuale è mostrabile (fonte API, < 24 ore).
   */
  priceHistory?: { value: number; at: string }[];
  /** Prezzo di riferimento barrato indicato da Amazon (savingBasis), se presente. */
  listPrice?: { value: number; checkedAt: string };
  /**
   * Aspetti citati nelle recensioni degli acquirenti, come li riassume Amazon
   * (es. "Facilità d'uso" positivo, "Rumorosità" contrastante). Solo nomi di aspetti, niente testo copiato.
   */
  opinions?: { positive: string[]; mixed: string[]; negative: string[]; checkedAt: string };
  /** Analisi editoriale originale. Tutti i campi sono testo scritto dalla redazione. */
  review?: {
    why?: string;
    solves?: string;
    bestFor?: string;
    differences?: string;
    beforeBuying?: string;
  };
  /** Giudizio editoriale 0–1 su pertinenza, reputazione e rapporto qualità-prezzo. */
  editorialScore?: number;
  /** false = escluso manualmente dalla redazione. */
  active?: boolean;
  notes?: string;
};

export type ExclusionReason =
  | "inattivo"
  | "prezzo-mancante"
  | "prezzo-basso"
  | "valutazione-mancante"
  | "valutazione-bassa"
  | "poche-recensioni"
  | "dati-scaduti"
  | "fuori-classifica";

export type RankedProduct = Product & {
  position: number;
  score: number;
  breakdown: {
    /** Valutazione corretta con media bayesiana (stelle), se il prodotto ha una valutazione inserita dalla redazione. */
    adjustedRating?: number;
    /** Componenti normalizzate 0–1. */
    ratingPart: number;
    volumePart: number;
    editorialPart: number;
  };
};

export type RankingResult = {
  ranked: RankedProduct[];
  excluded: { product: Product; reason: ExclusionReason }[];
  thresholds: { minPrice: number; minRating: number; minReviews: number; maxAgeDays: number };
};
