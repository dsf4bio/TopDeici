"use client";

import type { ReactNode } from "react";

// Finestra di dettaglio del prodotto. Si apre dalla foto e da "Scopri di più";
// il contenuto è già nella pagina (anche per i motori di ricerca).

const dialog = (id: string) => document.getElementById(id) as HTMLDialogElement | null;

/** Pulsante che apre la finestra `id` (foto del prodotto o "Scopri di più"). */
export function OpenDetails({ id, className, label, children }: { id: string; className: string; label?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} aria-label={label} aria-haspopup="dialog" onClick={() => dialog(id)?.showModal()}>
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
      // Clic sullo sfondo scuro: chiude.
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
