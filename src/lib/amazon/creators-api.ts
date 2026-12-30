// Client per Amazon Creators API, il successore di PA-API 5 (ritirata nel 2026).
//
// Verificato sulla documentazione ufficiale (Using cURL, dicembre 2026):
//   - credenziali 3.x (Login with Amazon): token da https://api.amazon.co.uk/auth/o2/token per la 3.2 (Europa,
//     Italia compresa), api.amazon.com per la 3.1, api.amazon.co.jp per la 3.3; richiesta JSON con
//     grant_type client_credentials, client_id, client_secret e scope "creatorsapi::default"; token valido 3600 s;
//   - credenziali 2.x (Cognito): richiesta form-urlencoded, scope "creatorsapi/default" e intestazione
//     "Authorization: Bearer <token>, Version <versione>";
//   - host https://creatorsapi.amazon, percorso /catalog/v1/; intestazioni Authorization, Content-Type, x-marketplace;
//   - getItems: itemIds, itemIdType "ASIN", marketplace, partnerTag, resources; risposta in itemsResult.items.
//
// Basta impostare AMAZON_CREATORS_VERSION (es. 3.2): indirizzo e formato del token si scelgono da soli.
// AMAZON_CREATORS_TOKEN_URL resta facoltativo, per forzare un indirizzo diverso.
//
// Stelle e numero di recensioni: la risposta prevede un campo customerReviews. Lo chiediamo; se il tuo account
// non lo riceve, la richiesta riparte senza e il sito continua a usare i dati inseriti dalla redazione.

import { affiliateTag } from "../affiliate";

const API_BASE = process.env.AMAZON_CREATORS_API_BASE || "https://creatorsapi.amazon/catalog/v1";
const GET_ITEMS_PATH = process.env.AMAZON_CREATORS_GET_ITEMS_PATH || "/getItems";

const SEARCH_ITEMS_PATH = process.env.AMAZON_CREATORS_SEARCH_ITEMS_PATH || "/searchItems";

export const RESOURCES = [
  "itemInfo.title",
  "itemInfo.byLineInfo",
  "itemInfo.features",
  "itemInfo.manufactureInfo",
  "images.primary.large",
  "offersV2.listings.price",
  "offersV2.listings.availability",
  "browseNodeInfo.websiteSalesRank",
];

/** Risorse con stelle e recensioni: si provano e, se Amazon le rifiuta, si tolgono per il resto dell'esecuzione. */
const REVIEW_RESOURCES = ["customerReviews.count", "customerReviews.starRating"];
let reviewResourcesAllowed = process.env.AMAZON_CREATORS_NO_REVIEWS ? false : true;

export type ApiItem = {
  asin: string;
  title?: string;
  brand?: string;
  model?: string;
  image?: string;
  price?: number;
  /** Prezzo di riferimento barrato (savingBasis), se Amazon lo indica. */
  listPrice?: number;
  available?: boolean;
  features?: string[];
  salesRank?: number;
  /** Media stelle e numero di valutazioni, solo se Amazon li restituisce davvero. */
  starRating?: number;
  reviewCount?: number;
};

let token: { value: string; expires: number } | undefined;

const LWA_TOKEN_URL: Record<string, string> = {
  "3.1": "https://api.amazon.com/auth/o2/token",
  "3.2": "https://api.amazon.co.uk/auth/o2/token",
  "3.3": "https://api.amazon.co.jp/auth/o2/token",
};
const COGNITO_TOKEN_URL: Record<string, string> = {
  "2.2": "https://creatorsapi.auth.eu-south-2.amazoncognito.com/oauth2/token",
  "2.3": "https://creatorsapi.auth.us-west-2.amazoncognito.com/oauth2/token",
};

const version = () => (process.env.AMAZON_CREATORS_VERSION || "3.2").trim();
const isV2 = () => version().startsWith("2.");

async function accessToken(): Promise<string> {
  if (token && token.expires > Date.now() + 60_000) return token.value;
  const v = version();
  const url = process.env.AMAZON_CREATORS_TOKEN_URL || (isV2() ? COGNITO_TOKEN_URL[v] : LWA_TOKEN_URL[v]);
  const id = process.env.AMAZON_CREATORS_CLIENT_ID;
  const secret = process.env.AMAZON_CREATORS_CLIENT_SECRET;
  if (!id || !secret) throw new Error("Mancano AMAZON_CREATORS_CLIENT_ID o AMAZON_CREATORS_CLIENT_SECRET");
  if (!url) throw new Error(`Versione credenziali ${v} sconosciuta: imposta AMAZON_CREATORS_TOKEN_URL`);

  const res = isV2()
    ? await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ grant_type: "client_credentials", client_id: id, client_secret: secret, scope: "creatorsapi/default" }),
      })
    : await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grant_type: "client_credentials", client_id: id, client_secret: secret, scope: "creatorsapi::default" }),
      });
  // Il testo della risposta può contenere dettagli sensibili: nei log solo lo stato.
  if (!res.ok) throw new Error(`Token Creators API: HTTP ${res.status} (credenziali o versione ${v} non accettate)`);
  const json = (await res.json()) as { access_token: string; expires_in?: number };
  token = { value: json.access_token, expires: Date.now() + (json.expires_in ?? 3600) * 1000 };
  return token.value;
}

// Legge un percorso "a.b.c" senza distinguere maiuscole iniziali (itemInfo / ItemInfo).
function pick(obj: unknown, dotted: string): unknown {
  return dotted.split(".").reduce<unknown>((cur, key) => {
    if (cur === null || typeof cur !== "object") return undefined;
    if (Array.isArray(cur)) cur = cur[0];
    const rec = cur as Record<string, unknown>;
    return rec[key] ?? rec[key[0]!.toUpperCase() + key.slice(1)];
  }, obj);
}
const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);
const numOrUndef = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);

/** Tipi di disponibilità "in magazzino" (visti nelle risposte reali di Amazon.it). */
const IN_STOCK = new Set(["IN_STOCK", "IN_STOCK_SCARCE"]);

/** L'offerta che Amazon mostra nella pagina prodotto (Buy Box); se manca, la prima. */
function buyBox(raw: unknown): unknown {
  const listings = pick(raw, "offersV2.listings");
  if (!Array.isArray(listings)) return undefined;
  return listings.find((l) => (l as Record<string, unknown>)?.isBuyBoxWinner === true) ?? listings[0];
}

export function mapItem(raw: unknown): ApiItem | undefined {
  const asin = str(pick(raw, "asin"));
  if (!asin) return undefined;
  const offer = buyBox(raw);
  return {
    asin,
    title: str(pick(raw, "itemInfo.title.displayValue")),
    brand: str(pick(raw, "itemInfo.byLineInfo.brand.displayValue")) ?? str(pick(raw, "itemInfo.byLineInfo.manufacturer.displayValue")),
    model: str(pick(raw, "itemInfo.manufactureInfo.model.displayValue")),
    image: str(pick(raw, "images.primary.large.url")),
    price: numOrUndef(pick(offer, "price.money.amount")),
    listPrice: numOrUndef(pick(offer, "price.savingBasis.money.amount")),
    features: (() => {
      const v = pick(raw, "itemInfo.features.displayValues");
      const list = (Array.isArray(v) ? v : []).map(str).filter((x): x is string => Boolean(x));
      return list.length ? list.slice(0, 5) : undefined;
    })(),
    salesRank: numOrUndef(pick(raw, "browseNodeInfo.websiteSalesRank.salesRank")),
    ...(() => {
      const stars = numOrUndef(pick(raw, "customerReviews.starRating.value")) ?? numOrUndef(pick(raw, "customerReviews.starRating"));
      const count = numOrUndef(pick(raw, "customerReviews.count"));
      // Si usano solo se ci sono entrambi e hanno valori plausibili.
      return stars !== undefined && count !== undefined && stars > 0 && stars <= 5 && count >= 0
        ? { starRating: stars, reviewCount: count }
        : {};
    })(),
    // Disponibili: in magazzino, o spedizione in pochi giorni (LEADTIME "spedito entro 2-3 giorni").
    // Non disponibili: esauriti, preordini (AVAILABLE_DATE), spedizione in settimane o mesi.
    available: (() => {
      const type = str(pick(offer, "availability.type"))?.toUpperCase();
      if (!type) return offer ? false : undefined;
      if (IN_STOCK.has(type)) return true;
      if (type === "LEADTIME") return !/settiman|mes[ei]/i.test(str(pick(offer, "availability.message")) ?? "");
      return false;
    })(),
  };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Una chiamata all'API, con attesa e nuovo tentativo se Amazon segnala troppe richieste. */
async function call(path: string, body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const marketplace = process.env.AMAZON_CREATORS_MARKETPLACE || "www.amazon.it";
  for (let attempt = 0; ; attempt++) {
    const resources = [...RESOURCES, ...(reviewResourcesAllowed ? REVIEW_RESOURCES : [])];
    const bearer = `Bearer ${await accessToken()}` + (isV2() ? `, Version ${version()}` : "");
    const res = await fetch(API_BASE + path, {
      method: "POST",
      headers: { Authorization: bearer, "Content-Type": "application/json", "x-marketplace": marketplace },
      body: JSON.stringify({ partnerTag: affiliateTag(), marketplace, resources, ...body }),
    });
    if (res.status === 429 && attempt < 3) {
      await sleep(2000 * (attempt + 1));
      continue;
    }
    if (res.status === 400 && reviewResourcesAllowed) {
      const text = await res.text();
      if (/customerReviews|resource/i.test(text)) {
        console.warn("Stelle e recensioni non disponibili per questo account: si continua senza.");
        reviewResourcesAllowed = false;
        continue;
      }
      throw new Error(`${path}: HTTP 400 ${text.slice(0, 300)}`);
    }
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
    await sleep(1100); // circa 1 richiesta al secondo
    const json = (await res.json()) as Record<string, unknown>;
    if (process.env.AMAZON_CREATORS_DEBUG === "true") debugDump(json);
    return json;
  }
}

/** Diagnostica: stampa nei log le parti della risposta che servono per controllare la lettura dei dati. */
function debugDump(json: Record<string, unknown>) {
  const raw = pick(json, "itemsResult.items") ?? pick(json, "searchResult.items");
  const items = Array.isArray(raw) ? raw : [];
  if (!items.length) console.log("[debug] risposta senza prodotti:", JSON.stringify(json).slice(0, 1500));
  for (const it of items) {
    const part = (k: string) => JSON.stringify(pick(it, k) ?? null);
    console.log(`[debug] ${part("asin")} offersV2=${part("offersV2").slice(0, 1200)}`);
    console.log(`[debug]   browseNodeInfo=${part("browseNodeInfo").slice(0, 600)} customerReviews=${part("customerReviews").slice(0, 300)}`);
  }
}

function itemsOf(json: Record<string, unknown>): ApiItem[] {
  const raw = pick(json, "searchResult.items") ?? pick(json, "itemsResult.items") ?? pick(json, "items");
  return (Array.isArray(raw) ? raw : []).map(mapItem).filter((i): i is ApiItem => Boolean(i));
}

/** Recupera fino a 10 ASIN per chiamata. */
export async function getItems(asins: string[]): Promise<ApiItem[]> {
  const out: ApiItem[] = [];
  for (let i = 0; i < asins.length; i += 10) {
    out.push(...itemsOf(await call(GET_ITEMS_PATH, { itemIds: asins.slice(i, i + 10), itemIdType: "ASIN" })));
  }
  return out;
}

/**
 * Cerca prodotti per parole chiave. Prezzo minimo e stelle minime sono filtri di Amazon stessa.
 * minReviewsRating accetta solo interi sotto 5: 4 è il filtro più severo disponibile.
 */
export async function searchItems(opts: {
  keywords: string;
  searchIndex?: string;
  sortBy?: "AvgCustomerReviews" | "Featured" | "Relevance";
  minPriceEuro: number;
  minReviewsRating: number;
  page?: number;
}): Promise<ApiItem[]> {
  return itemsOf(
    await call(SEARCH_ITEMS_PATH, {
      keywords: opts.keywords,
      searchIndex: opts.searchIndex ?? "All",
      sortBy: opts.sortBy ?? "AvgCustomerReviews",
      minPrice: Math.round(opts.minPriceEuro * 100),
      minReviewsRating: opts.minReviewsRating,
      itemCount: 10,
      itemPage: opts.page ?? 1,
      availability: "Available",
      condition: "New",
    }),
  );
}
