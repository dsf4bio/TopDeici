"use client";

import { useRef, type ReactNode } from "react";

// "Scopri di più": apre una finestra con tutti i dettagli del prodotto, così le schede in classifica
// restano tutte della stessa altezza. Il contenuto è già nella pagina (anche per i motori di ricerca).
export function MoreInfo({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className="pcard-more" onClick={() => ref.current?.showModal()}>
        Scopri di più <span aria-hidden="true">→</span>
      </button>
      <dialog
        ref={ref}
        className="pdialog"
        aria-label={title}
        // Clic sullo sfondo scuro: chiude.
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <div className="pdialog-inner">
          <button type="button" className="pdialog-close" onClick={close} aria-label="Chiudi">
            ×
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
