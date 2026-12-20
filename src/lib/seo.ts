import type { Metadata } from "next";
import { SITE } from "./config";
import { productUrl } from "./affiliate";
import { displayablePrice } from "./format";
import { migliori } from "./lingua";
import type { Category, CategoryGuide, MacroCategory, RankedProduct } from "./types";

// Immagine di anteprima per WhatsApp, Facebook, X e gli altri social (1200×630, in public/).
const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name}: i 10 migliori prodotti Amazon per ogni categoria` };

/** "Generico" è il segnaposto che Amazon usa quando manca la marca: non è una marca da mostrare a Google. */
export const hasRealBrand = (brand?: string) => !!brand && !/^(generico|generic|senza marca|unbranded)$/i.test(brand.trim());

/** Google taglia le descrizioni oltre ~160 caratteri: accorcia all'ultima parola intera. */
export function fitDescription(text: string, max = 160) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:.\-]+$/, "")}…`;
}

export const absolute = (pathname: string) => (pathname === "/" ? SITE.url : `${SITE.url}${pathname}`);

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** Titolo già completo: non aggiunge " | TopDieci" (serve alla homepage, che contiene già il marchio). */
  absoluteTitle?: boolean;
}): Metadata {
  const url = absolute(opts.path);
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: fitDescription(opts.description),
    alternates: { canonical: url },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { title: opts.title, description: fitDescription(opts.description), url, siteName: SITE.name, locale: SITE.locale, type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: opts.title, description: fitDescription(opts.description), images: [OG_IMAGE.url] },
  };
}

type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.path) })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#org`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/icon-512.png`,
        description: SITE.description,
        // Il pubblico di riferimento è in Italia: le classifiche riguardano solo prodotti venduti su Amazon.it.
        areaServed: { "@type": "Country", name: "Italia", identifier: "IT" },
        knowsLanguage: "it-IT",
        founder: { "@type": "Person", name: SITE.owner },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: SITE.contactEmail,
          availableLanguage: "Italian",
          areaServed: "IT",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        inLanguage: "it-IT",
        publisher: { "@id": `${SITE.url}/#org` },
        // Niente SearchAction: Google ha ritirato la casella di ricerca nei risultati (novembre 2024).
      },
    ],
  };
}

/**
 * Classifica come ItemList. Non usiamo AggregateRating: Google lo vieta
 * per valutazioni raccolte da siti terzi, e le stelle qui vengono da Amazon.
 */
export function rankingJsonLd(
  category: Category,
  macro: MacroCategory,
  ranked: RankedProduct[],
  guide?: CategoryGuide,
  updated?: string,
  now = new Date(),
) {
  const url = absolute(`/${macro.slug}/${category.slug}`);
  const name = `${migliori(category, ranked.length)} su Amazon.it`;
  const graph: object[] = [
    {
      // La pagina stessa: lingua, sito di appartenenza e data dell'ultima verifica dei dati.
      "@type": "CollectionPage",
      "@id": `${url}#pagina`,
      url,
      name,
      description: category.summary,
      inLanguage: "it-IT",
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#org` },
      ...(updated ? { dateModified: updated } : {}),
      mainEntity: { "@id": `${url}#classifica` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#classifica`,
      name,
      numberOfItems: ranked.length,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      itemListElement: ranked.map((p) => {
        const price = displayablePrice(p, now);
        // Google accetta un "Product" solo con offers, review o aggregateRating. Le stelle sono
        // di Amazon (vietato riusarle) e i prezzi si possono mostrare solo se arrivano dalle API
        // e sono freschi: fino ad allora ogni voce è un semplice elemento di elenco.
        if (!price) {
          return {
            "@type": "ListItem",
            position: p.position,
            name: p.title,
            url: `${url}#p-${p.asin}`,
            ...(p.image ? { image: p.image } : {}),
          };
        }
        return {
          "@type": "ListItem",
          position: p.position,
          url: `${url}#p-${p.asin}`,
          item: {
            "@type": "Product",
            name: p.title,
            ...(hasRealBrand(p.brand) ? { brand: { "@type": "Brand", name: p.brand } } : {}),
            ...(p.model ? { model: p.model } : {}),
            ...(p.image ? { image: p.image } : {}),
            sku: p.asin,
            url: productUrl(p, macro.slug),
            offers: {
              "@type": "Offer",
              price: p.price!.value.toFixed(2),
              priceCurrency: "EUR",
              priceValidUntil: new Date(now.getTime() + 86_400_000).toISOString().slice(0, 10),
              availability: "https://schema.org/InStock",
              url: productUrl(p, macro.slug),
              seller: { "@type": "Organization", name: "Amazon.it" },
            },
          },
        };
      }),
    },
  ];
  if (guide?.faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: guide.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
