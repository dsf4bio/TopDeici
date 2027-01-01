import { NextResponse } from "next/server";
import { categoryPath, getCategories, getCategory, getProducts, getRanking } from "@/lib/catalog";
import { productUrl } from "@/lib/affiliate";
import { MAX_SHARED, parseListCode } from "@/lib/lista";
import { shortTitle } from "@/lib/testi";

// Lista dei preferiti condivisa: /l/<codice breve>, oppure i vecchi link /preferiti?lista=slug.ASIN_slug.ASIN
// Restituisce i dati minimi per mostrarla a chi apre il link. Solo categorie e ASIN esistenti.
const ITEM = /^([a-z0-9-]{2,60})\.([A-Z0-9]{10})$/;

// Il codice breve non contiene la categoria. I file prodotto cambiano solo con un nuovo deploy.
let categoryOf: Map<string, string> | undefined;
function findCategory(asin: string): string | undefined {
  // Al contrario: se un prodotto sta in più categorie, vale la prima.
  categoryOf ??= new Map([...getCategories()].reverse().flatMap((c) => getProducts(c.slug).map((p): [string, string] => [p.asin, c.slug])));
  return categoryOf.get(asin);
}

export function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("p") ?? "";
  const old = raw
    .split("_")
    .slice(0, MAX_SHARED)
    .map((s) => s.match(ITEM))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map(([, slug, asin]) => ({ slug, asin }));
  const items = (old.length ? old : parseListCode(raw).map((asin) => ({ slug: findCategory(asin), asin })))
    .flatMap(({ slug, asin }) => {
      const c = slug ? getCategory(slug) : undefined;
      const p = c && getProducts(c.slug).find((x) => x.asin === asin);
      if (!c || !p) return [];
      const position = getRanking(c.slug).ranked.find((x) => x.asin === asin)?.position ?? 1;
      return [
        {
          asin: p.asin,
          title: shortTitle(p.title),
          brand: p.brand,
          image: p.image,
          href: productUrl(p, c.macro),
          category: c.slug,
          categoryName: c.name,
          categoryPath: categoryPath(c),
          position,
        },
      ];
    });
  return NextResponse.json(items, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
}
