"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

// Finestra di dettaglio del prodotto. Si apre dalla foto e da "Scopri di più";
// il contenuto è già nella pagina (anche per i motori di ricerca).
// Mentre è aperta la pagina sotto resta ferma: si scorre solo dentro la finestra.

const dialog = (id: string) => document.getElementById(id) as HTMLDialogElement | null;
let scrollY = 0;

function lockPage() {
  scrollY = window.scrollY;
  const b = document.body.style;
  // position: fixed blocca lo scorrimento anche su iPhone, dove overflow: hidden non basta.
  b.position = "fixed";
  b.top = `-${scrollY}px`;
  b.left = "0";
  b.right = "0";
  b.width = "100%";
  document.documentElement.classList.add("dialog-open");
}

function unlockPage() {
  if (!document.documentElement.classList.contains("dialog-open")) return;
  const b = document.body.style;
  b.position = b.top = b.left = b.right = b.width = "";
  document.documentElement.classList.remove("dialog-open");
  window.scrollTo({ top: scrollY, behavior: "instant" as ScrollBehavior });
}

/** Pulsante che apre la finestra `id` (foto del prodotto o "Scopri di più"). */
export function OpenDetails({ id, className, label, children }: { id: string; className: string; label?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      aria-haspopup="dialog"
      onClick={() => {
        const d = dialog(id);
        if (!d || d.open) return;
        lockPage();
        d.showModal();
        d.scrollTop = 0;
      }}
    >
      {children}
    </button>
  );
}

export function ProductDialog({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <dialog
      id={id}
      className="pdialog"
      aria-label={title}
      onClose={unlockPage}
      // Clic sullo sfondo sfocato: chiude.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="pdialog-inner">
        <button type="button" className="pdialog-close" onClick={() => dialog(id)?.close()} aria-label="Chiudi">
          ×
        </button>
        {children}
      </div>
    </dialog>
  );
}

/**
 * Mezza descrizione su `lines` righe con "Scopri di più…" subito dopo l'ultima parola visibile.
 * Il testo viene accorciato parola per parola finché testo e scritta stanno nelle righe disponibili,
 * e ricalcolato quando cambia la larghezza.
 */
export function BlurbMore({ text, dialogId, lines = 2 }: { text?: string; dialogId: string; lines?: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const p = ref.current;
    const span = p?.querySelector<HTMLSpanElement>(".blurb-text");
    if (!p || !span || !text) return;
    const words = text.split(/\s+/);
    let width = -1;
    const fit = () => {
      if (p.clientWidth === width) return;
      width = p.clientWidth;
      const max = parseFloat(getComputedStyle(p).lineHeight) * lines + 1;
      const show = (n: number) => (span.textContent = words.slice(0, n).join(" "));
      show(words.length);
      if (p.scrollHeight <= max) return;
      let lo = 0;
      let hi = words.length - 1;
      while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        show(mid);
        if (p.scrollHeight <= max) lo = mid;
        else hi = mid - 1;
      }
      show(lo);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(p);
    return () => ro.disconnect();
  }, [text, lines]);

  return (
    <p className="pcard-blurb" ref={ref}>
      {text ? <span className="blurb-text">{text}</span> : null}{" "}
      <OpenDetails id={dialogId} className="pcard-more">
        Scopri di più…
      </OpenDetails>
    </p>
  );
}
