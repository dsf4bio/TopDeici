import { Breadcrumb } from "@/components/Breadcrumb";
import { SharedList } from "@/components/Preferiti";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ codice: string }> };

// L'indirizzo completo serve anche qui: Facebook condivide quello indicato nei metadati.
export async function generateMetadata({ params }: Props) {
  return pageMetadata({
    title: "Una lista per te",
    description: "Prodotti scelti per te dalle classifiche TopDieci. Apri la lista e salva quelli che ti interessano.",
    path: `/l/${(await params).codice}`,
    noindex: true,
  });
}

export default async function SharedListPage({ params }: Props) {
  const { codice } = await params;
  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumb items={[{ name: "Lista condivisa", path: `/l/${codice}` }]} />
        <h1>Una lista per te</h1>
        <p className="lede">Prodotti scelti da chi ti ha mandato il link. Tocca il cuore per salvarli nei tuoi preferiti.</p>
      </div>
      <section className="section">
        <SharedList code={codice} />
      </section>
    </div>
  );
}
