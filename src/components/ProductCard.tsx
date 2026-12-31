import type { CardModel } from "@/lib/view";
import { hasRealBrand } from "@/lib/seo";
import { AffiliateLink } from "./AffiliateLink";
import { OpenDetails, ProductDialog } from "./MoreInfo";
import { WishButton } from "./Preferiti";

export function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="stars" aria-label={label}>
      <span className="stars-bar" aria-hidden="true">
        <i style={{ width: `${(value / 5) * 100}%` }} />
      </span>
    </span>
  );
}

// Scheda prodotto a dimensione fissa. Priorità: foto e titolo esplicativo; poi tre vantaggi,
// mezza descrizione, prezzo e pulsante per Amazon. La foto e "Scopri di più" aprono la finestra
// di dettaglio, breve, che porta alla pagina del prodotto su Amazon.
export function ProductCard({
  p,
  category,
  categoryName,
  categoryPath,
}: {
  p: CardModel;
  category: string;
  categoryName: string;
  categoryPath: string;
}) {
  const brand = hasRealBrand(p.brand) ? p.brand : "";
  const dialogId = `dettagli-${p.asin}`;
  const pos = String(p.position).padStart(2, "0");
  const toAmazon = (label: string, className = "btn btn-amazon") => (
    <AffiliateLink href={p.href} asin={p.asin} category={category} position={p.position} placement="scheda" className={className}>
      {label} <span className="arrow" aria-hidden="true">→</span>
    </AffiliateLink>
  );
  const price = p.price ? (
    <p className="price">
      <strong>{p.price.text}</strong>
      {p.deal && <em className="deal-tag">−{p.deal.percent}%</em>}
      <small>Prezzo Amazon al {p.price.at}</small>
    </p>
  ) : (
    <p className="price">
      <small>Prezzo su Amazon.it</small>
    </p>
  );
  const image = (size: number, eager: boolean) =>
    p.image ? (
      // Immagine servita da Amazon: non va ottimizzata né copiata sui nostri server.
      <img src={p.image} alt={p.title} width={size} height={size} loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" />
    ) : (
      <span className="noimg">Foto su Amazon.it</span>
    );

  return (
    <li className={`pcard${p.position === 1 ? " is-first" : ""}`} id={`p-${p.asin}`}>
      <OpenDetails id={dialogId} className="pcard-media" label={`Dettagli: ${p.shortTitle}`}>
        <span className="pcard-rank" aria-label={`Posizione ${p.position}`}>
          {pos}
          {p.position === 1 && <small>Il migliore</small>}
        </span>
        {image(260, p.position <= 2)}
      </OpenDetails>

      <WishButton
        item={{ asin: p.asin, title: p.shortTitle, brand, image: p.image, href: p.href, category, categoryName, categoryPath, position: p.position }}
      />

      <div className="pcard-body">
        <p className="pcard-top">
          {p.badge ? (
            <span className="pcard-badge" title={p.badge.hint}>
              {p.badge.label}
            </span>
          ) : null}
          {brand ? <span className="pcard-brand">{brand}</span> : null}
        </p>
        <h3 title={p.title}>{p.shortTitle}</h3>
        {p.benefits.length > 0 && (
          <ul className="pcard-benefits">
            {p.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {p.blurb && <p className="pcard-blurb">{p.blurb}</p>}
        <div className="pcard-buy">
          {price}
          <div className="pcard-actions">
            <OpenDetails id={dialogId} className="pcard-more">
              Scopri di più
            </OpenDetails>
            {toAmazon("Vedi su Amazon")}
          </div>
        </div>
      </div>

      <ProductDialog id={dialogId} title={p.shortTitle}>
        <div className="pdialog-media">{image(400, false)}</div>
        <div className="pdialog-text">
          {brand ? <p className="pcard-brand">{brand}</p> : null}
          <h3 className="pdialog-title">{p.shortTitle}</h3>
          {p.highlights.length > 0 && (
            <ul className="pdialog-benefits">
              {p.highlights.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          {/* La mezza descrizione solo se non ripete uno dei vantaggi già elencati. */}
          {p.blurb && !p.highlights.some((h) => p.blurb!.toLowerCase().startsWith(h.toLowerCase())) && <p className="pdialog-blurb">{p.blurb}</p>}
          <div className="pdialog-buy">
            {price}
            {p.priceNote && <span className={`price-note is-${p.priceNote.tone}`}>{p.priceNote.text}</span>}
            {toAmazon("Vai al prodotto su Amazon", "btn btn-amazon btn-block")}
          </div>
        </div>
      </ProductDialog>
    </li>
  );
}
