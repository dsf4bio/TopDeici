"use client";

import type { ReactNode } from "react";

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
