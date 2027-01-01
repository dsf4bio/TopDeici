"use client";

import Link from "next/link";
import { ProductPhoto } from "./ProductPhoto";
import { useEffect, useState } from "react";
import { AffiliateLink } from "./AffiliateLink";
import { ShareMenu } from "./Condividi";
import { listCode } from "@/lib/lista";

// Preferiti salvati nel browser (localStorage): niente account, niente dati sui nostri server.
// Il salvataggio può non essere disponibile (navigazione privata, browser che lo bloccano): in quel caso
// il cuore funziona solo finché la pagina resta aperta.

export type WishItem = {
  asin: string;
  title: string;
  brand?: string;
  image?: string;
  href: string;
  category: string;
  categoryName: string;
  categoryPath: string;
  position: number;
};

const KEY = "topdieci:preferiti";
const EVENT = "topdieci:preferiti";
let memory: WishItem[] = [];

function read(): WishItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list: unknown = raw ? JSON.parse(raw) : [];
    memory = Array.isArray(list) ? (list as WishItem[]).filter((i) => i && typeof i.asin === "string") : [];
  } catch {
    // localStorage non disponibile: resta la copia in memoria.
  }
  return memory;
}

function write(list: WishItem[]) {
  memory = list;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Salvataggio non disponibile: i preferiti restano solo in questa pagina.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Elenco dei preferiti, aggiornato quando cambia (anche da un'altra scheda del browser). */
function useWishlist(): WishItem[] {
  const [list, setList] = useState<WishItem[]>([]);
  useEffect(() => {
    const sync = () => setList([...read()]);
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return list;
}

export function WishButton({ item }: { item: WishItem }) {
  const list = useWishlist();
  const saved = list.some((i) => i.asin === item.asin);
  return (
    <button
      type="button"
      className={`wish${saved ? " is-saved" : ""}`}
      aria-pressed={saved}
      aria-label={saved ? "Togli dai preferiti" : "Aggiungi ai preferiti"}
      title={saved ? "Togli dai preferiti" : "Aggiungi ai preferiti"}
      onClick={() => write(saved ? read().filter((i) => i.asin !== item.asin) : [...read().filter((i) => i.asin !== item.asin), item])}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-9.4-9.3C1.3 7.9 3.4 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.5 0 5.6 3.4 4.3 6.7-1.9 4.7-9.4 9.3-9.4 9.3z" />
      </svg>
    </button>
  );
}

/** Link "Preferiti" nell'intestazione: cuore con il numero dei prodotti salvati in un pallino arancione. */
export function WishLink() {
  const n = useWishlist().length;
  return (
    <Link href="/preferiti" className="nav-wish" aria-label={n ? `Preferiti: ${n} prodotti` : "Preferiti"} title="Preferiti">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-9.4-9.3C1.3 7.9 3.4 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.5 0 5.6 3.4 4.3 6.7-1.9 4.7-9.4 9.3-9.4 9.3z" />
      </svg>
      {n > 0 && (
        <span className="nav-wish-count" aria-hidden="true">
          {n > 99 ? "99+" : n}
        </span>
      )}
    </Link>
  );
}

/** Link condivisibile della lista: /l/<codice breve> */
const shareUrl = (list: WishItem[]) => `${window.location.origin}/l/${listCode(list.map((i) => i.asin))}`;

function Items({ list }: { list: WishItem[] }) {
  return (
    <ul className="wishlist">
      {list.map((i) => (
        <li key={i.asin}>
          {i.image ? <span className="photo-box"><ProductPhoto src={i.image} size={96} /></span> : <span />}
          <div>
            <p className="pcard-brand">{i.brand}</p>
            <p className="wishlist-title">{i.title}</p>
            <p className="wishlist-cat">
              <Link href={`${i.categoryPath}#p-${i.asin}`}>{i.categoryName}</Link>
            </p>
          </div>
          <div className="wishlist-actions">
            <AffiliateLink href={i.href} asin={i.asin} category={i.category} position={i.position} placement="scheda" className="btn btn-amazon">
              Vedi su Amazon <span className="arrow" aria-hidden="true">→</span>
            </AffiliateLink>
            <WishButton item={i} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Una lista ricevuta da qualcuno: /l/<codice>, oppure un vecchio link /preferiti?lista=... */
export function SharedList({ code }: { code: string }) {
  const [shared, setShared] = useState<WishItem[] | null>(null);
  useEffect(() => {
    fetch(`/api/lista?p=${encodeURIComponent(code)}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((items: WishItem[]) => setShared(Array.isArray(items) ? items : []))
      .catch(() => setShared([]));
  }, [code]);

  if (!shared) return <p role="status">Apro la lista…</p>;
  const saveAll = () => write([...read().filter((i) => !shared.some((s) => s.asin === i.asin)), ...shared]);
  return (
    <div className="wish-shared">
      <div className="wish-shared-head">
        <p><strong>Lista condivisa con te</strong> · {shared.length} {shared.length === 1 ? "prodotto" : "prodotti"}</p>
        {shared.length > 0 && (
          <button type="button" className="btn btn-ghost" onClick={saveAll}>
            Salva tutti nei miei preferiti
          </button>
        )}
      </div>
      {shared.length ? <Items list={shared} /> : <p>Questa lista non contiene prodotti disponibili.</p>}
      {/* Un link normale: da un vecchio indirizzo la pagina è la stessa e va ricaricata. */}
      <p><a href="/preferiti">Vai ai tuoi preferiti</a></p>
    </div>
  );
}

/** Pagina /preferiti: l'elenco salvato in questo browser. */
export function WishList() {
  const list = useWishlist();
  const [oldLink, setOldLink] = useState<string | null>(null);
  const [url, setUrl] = useState("");

  useEffect(() => setOldLink(new URLSearchParams(window.location.search).get("lista")), []);
  useEffect(() => {
    if (list.length) setUrl(shareUrl(list));
  }, [list]);

  if (oldLink) return <SharedList code={oldLink} />;
  if (!list.length) {
    return (
      <div className="empty-deals">
        <p><strong>Non hai ancora salvato nessun prodotto.</strong></p>
        <p>Tocca il cuore su una scheda per ritrovarla qui. I preferiti restano in questo browser, senza bisogno di account.</p>
        <p><Link href="/categorie">Sfoglia le classifiche</Link></p>
      </div>
    );
  }
  return (
    <>
      <div className="wish-toolbar">
        <p>
          <strong>{list.length}</strong> {list.length === 1 ? "prodotto salvato" : "prodotti salvati"}
        </p>
        {url && <ShareMenu url={url} text="Guarda la mia lista di prodotti su TopDieci:" />}
      </div>
      <Items list={list} />
    </>
  );
}
