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

// Scheda prodotto a dimensione fissa. Priorità: foto (tutte della stessa misura) e titolo esplicativo;
// poi tre vantaggi, mezza descrizione che finisce con "Scopri di più", prezzo e pulsante per Amazon.
// La foto e "Scopri di più" aprono la finestra con molte più informazioni e il collegamento alla pagina Amazon.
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
  const specs = p.specs.filter((s) => s.value !== "—");
  const toAmazon = (label: string, className = "btn btn-amazon") => (
    <AffiliateLink href={p.href} asin={p.asin} category={category} position={p.position} placement="scheda" className={className}>
      {label} <span className="arrow" aria-hidden="true">→</span>
    </AffiliateLink>
  );
  const price = (className: string) => (
    <p className={`price ${className}`}>
      {p.price ? (
        <>
          <strong>{p.price.text}</strong>
          {p.deal && <em className="deal-tag">−{p.deal.percent}%</em>}
          <small>Prezzo Amazon al {p.price.at}</small>
        </>
      ) : (
        <small>Prezzo su Amazon.it</small>
      )}
    </p>
  );
  // Foto servita da Amazon (non va ottimizzata né copiata sui nostri server). Dietro, la stessa foto sfocata
  // riempie tutto il riquadro; davanti la foto è ingrandita e i suoi bordi sfumano nello sfocato.
  const image = (size: number, eager: boolean) =>
    p.image ? (
      <>
        <img className="photo-bg" src={p.image} alt="" aria-hidden="true" width={size} height={size} loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" />
        <img className="photo" src={p.image} alt={p.title} width={size} height={size} loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" />
      </>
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
        {image(300, p.position <= 2)}
      </OpenDetails>

      <WishButton
        item={{ asin: p.asin, title: p.shortTitle, brand, image: p.image, href: p.href, category, categoryName, categoryPath, position: p.position }}
      />

      {/* Accanto alla foto: marca ed etichetta (e, su telefono, il prezzo in grande). */}
      <div className="pcard-side">
        <p className="pcard-top">
          {p.badge ? (
            <span className="pcard-badge" title={p.badge.hint}>
              {p.badge.label}
            </span>
          ) : null}
          {brand ? <span className="pcard-brand">{brand}</span> : null}
        </p>
        {price("price-head")}
      </div>

      <h3 className="pcard-title" title={p.title}>
        {p.shortTitle}
      </h3>

      {p.benefits.length > 0 && (
        <ul className="pcard-benefits">
          {p.benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}

      {/* Mezza descrizione: si interrompe dopo due righe e finisce con "Scopri di più", che apre la finestra. */}
      <div className="pcard-blurb">
        {p.blurb ? <p>{p.blurb}</p> : null}
        <OpenDetails id={dialogId} className="pcard-more">
          Scopri di più
        </OpenDetails>
      </div>

      <div className="pcard-buy">
        {price("price-buy")}
        {toAmazon("Vedi su Amazon")}
      </div>

      <ProductDialog id={dialogId} title={p.shortTitle}>
        <div className="pdialog-media">{image(420, false)}</div>
        <div className="pdialog-text">
          {brand ? <p className="pcard-brand">{brand}</p> : null}
          <h3 className="pdialog-title">{p.shortTitle}</h3>
          {p.title !== p.shortTitle && <p className="pdialog-fulltitle">{p.title}</p>}
          {p.highlights.length > 0 && (
            <ul className="pdialog-benefits">
              {p.highlights.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          {p.description && <p className="pdialog-blurb">{p.description}</p>}
          {specs.length > 0 && (
            <dl className="pdialog-specs">
              {specs.map((s) => (
                <div key={s.key}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.opinions && p.opinions.positive.length > 0 && (
            <p className="pdialog-opinions">
              <b>Gli acquirenti apprezzano:</b> {p.opinions.positive.slice(0, 5).join(", ").toLowerCase()}
            </p>
          )}
          <div className="pdialog-buy">
            {price("price-dialog")}
            {p.priceNote && <span className={`price-note is-${p.priceNote.tone}`}>{p.priceNote.text}</span>}
            {toAmazon("Vai al prodotto su Amazon", "btn btn-amazon btn-block")}
          </div>
        </div>
      </ProductDialog>
    </li>
  );
}
