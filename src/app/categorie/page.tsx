import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CategoryTile } from "@/components/CategoryTile";
import { getCategories, getCategoriesOf, getMacros } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tutte le classifiche per categoria",
  description: `L'elenco completo delle ${getCategories().length} classifiche di TopDieci su Amazon.it, divise in ${getMacros().length} aree: tecnologia, informatica, casa, cucina, sport, auto e moto, giardino, animali, bambini, bellezza, salute, ufficio e gaming.`,
  path: "/categorie",
});

export default function CategoriesPage() {
  return (
    <>
      <div className="container page-head">
        <Breadcrumb items={[{ name: "Categorie", path: "/categorie" }]} />
        <h1>
          <span className="num">{getCategories().length}</span> categorie, {getMacros().length} aree
        </h1>
        <p className="lede">Scegli un&apos;area o vai direttamente alla categoria che ti interessa.</p>
      </div>
      {getMacros().map((m) => (
        <section key={m.slug} className="section" aria-labelledby={`area-${m.slug}`}>
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">{m.code}</p>
                <h2 id={`area-${m.slug}`}>{m.name}</h2>
              </div>
              <Link href={`/${m.slug}`} className="link-arrow">Apri l&apos;area</Link>
            </div>
            <div className="grid grid-3">
              {getCategoriesOf(m.slug).map((c) => (
                <CategoryTile key={c.slug} category={c} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
