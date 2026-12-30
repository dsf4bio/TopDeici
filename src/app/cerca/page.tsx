import { Breadcrumb } from "@/components/Breadcrumb";
import { SearchResults } from "@/components/SearchResults";
import { getSearchIndex } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cerca",
  description: "Cerca tra le categorie e i prodotti delle classifiche TopDieci.",
  path: "/cerca",
  noindex: true,
});

// Pagina statica e in cache come le altre: il testo cercato (?q=) lo legge il browser.
export const revalidate = 3600;

export default function SearchPage() {
  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumb items={[{ name: "Cerca", path: "/cerca" }]} />
        <h1>Cerca</h1>
      </div>
      <div className="doc">
        <SearchResults index={getSearchIndex()} />
      </div>
    </div>
  );
}
