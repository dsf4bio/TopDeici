import { NextResponse } from "next/server";
import { categoryPath, getCategory, getProducts, getRanking } from "@/lib/catalog";
import { productUrl } from "@/lib/affiliate";
import { shortTitle } from "@/lib/testi";

// Lista dei preferiti condivisa: /preferiti?lista=slug.ASIN_slug.ASIN
// Restituisce i dati minimi per mostrarla a chi apre il link. Solo categorie e ASIN esistenti.
const ITEM = /^([a-z0-9-]{2,60})\.([A-Z0-9]{10})$/;

export function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("p") ?? "";
  const items = raw
    .split("_")
    .slice(0, 50)
    .map((s) => s.match(ITEM))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .flatMap(([, slug, asin]) => {
      const c = getCategory(slug!);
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
