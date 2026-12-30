import { Breadcrumb } from "@/components/Breadcrumb";
import { WishList } from "@/components/Preferiti";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "I tuoi preferiti",
  description: "I prodotti delle classifiche TopDieci che hai salvato con il cuore, in questo browser.",
  path: "/preferiti",
  noindex: true,
});

export default function WishlistPage() {
  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumb items={[{ name: "Preferiti", path: "/preferiti" }]} />
        <h1>I tuoi preferiti</h1>
        <p className="lede">Salvati solo in questo browser: niente account e nessun dato inviato a noi.</p>
      </div>
      <section className="section">
        <WishList />
      </section>
    </div>
  );
}
