import type { CardModel } from "@/lib/view";
import { hasRealBrand } from "@/lib/seo";
import { AffiliateLink } from "./AffiliateLink";
import { MoreInfo } from "./MoreInfo";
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

// Scheda prodotto a dimensione fissa: tutte le schede della classifica hanno la stessa altezza.
// Titolo e vantaggi vengono accorciati; il resto (caratteristiche, opinioni, punti di forza) è in "Scopri di più".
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
  const brandLine = [hasRealBrand(p.brand) ? p.brand : "", p.model].filter(Boolean).join(" · ");
  const pos = String(p.position).padStart(2, "0");
  const specs = p.specs.filter((s) => s.value !== "—");
  const buy = (label: string) => (
    <AffiliateLink href={p.href} asin={p.asin} category={category} position={p.position} placement="scheda" className="btn btn-amazon">
      {label} <span className="arrow" aria-hidden="true">→</span>
    </AffiliateLink>
  );
  const price = (
    <p className="price">
      {p.price ? (
        <>
          <strong>{p.price.text}</strong>
          {p.deal && <em className="deal-tag">−{p.deal.percent}%</em>}
          <small>prezzo Amazon al {p.price.at}, può variare</small>
        </>
      ) : (
        <small>Vedi il prezzo su Amazon.it</small>
      )}
    </p>
  );

  return (
    <li className={`pcard${p.position === 1 ? " is-first" : ""}`} id={`p-${p.asin}`}>
      <div className="pcard-rank" aria-label={`Posizione ${p.position}`}>
        {pos}
        {p.position === 1 && <small>Il migliore</small>}
      </div>
      <AffiliateLink href={p.href} asin={p.asin} category={category} position={p.position} placement="scheda" className="pcard-media">
        {/* Immagine servita da Amazon: non va ottimizzata né copiata sui nostri server. */}
        {p.image ? (
          <img src={p.image} alt={p.title} width={220} height={220} loading={p.position <= 2 ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" />
        ) : (
          <span className="noimg">Foto su Amazon.it</span>
        )}
      </AffiliateLink>
      <WishButton
        item={{ asin: p.asin, title: p.title, brand: brandLine, image: p.image, href: p.href, category, categoryName, categoryPath, position: p.position }}
      />
      <div className="pcard-body">
        <p className="pcard-top">
          {p.badge ? <span className="pcard-badge" title={p.badge.hint}>{p.badge.label}</span> : null}
          {brandLine ? <span className="pcard-brand">{brandLine}</span> : null}
        </p>
        <h3 title={p.title}>{p.title}</h3>
        <ul className="pcard-features">
          {p.features.slice(0, 2).map((f) => (
            <li key={f} title={f}>{f}</li>
          ))}
        </ul>
        <MoreInfo title={p.title}>
          <p className="pcard-brand">{brandLine}</p>
          <h3 className="pdialog-title">{p.title}</h3>
          {p.image && <img className="pdialog-img" src={p.image} alt="" width={220} height={220} loading="lazy" referrerPolicy="no-referrer" />}
          {p.features.length > 0 && (
            <ul className="pdialog-features">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          )}
          {specs.length > 0 && (
            <dl className="pcard-specs">
              {specs.map((s) => (
                <div key={s.key}><dt>{s.label}</dt><dd>{s.value}</dd></div>
              ))}
            </dl>
          )}
          {p.opinions && (
            <div className="opinions">
              <h4>Cosa dicono gli acquirenti</h4>
              {p.opinions.positive.length > 0 && <p className="op-pos"><b>Apprezzati:</b> {p.opinions.positive.join(", ")}</p>}
              {p.opinions.mixed.length > 0 && <p className="op-mix"><b>Pareri contrastanti:</b> {p.opinions.mixed.join(", ")}</p>}
              {p.opinions.negative.length > 0 && (
                <p className="op-neg"><b>Da evitare se per te conta:</b> {p.opinions.negative.join(", ").toLowerCase()}</p>
              )}
            </div>
          )}
          {(p.strengths.length > 0 || p.weaknesses.length > 0) && (
            <div className="proscons">
              {p.strengths.length > 0 && <div className="pro"><h4>Punti di forza</h4><ul>{p.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>}
              {p.weaknesses.length > 0 && <div className="con"><h4>Limiti</h4><ul>{p.weaknesses.map((s) => <li key={s}>{s}</li>)}</ul></div>}
            </div>
          )}
          <div className="pcard-buy">
            {price}
            {p.priceNote && <span className={`price-note is-${p.priceNote.tone}`}>{p.priceNote.text}</span>}
            {buy("Vedi su Amazon")}
          </div>
        </MoreInfo>
        <div className="pcard-buy">
          {price}
          {buy("Vedi su Amazon")}
        </div>
      </div>
    </li>
  );
}
