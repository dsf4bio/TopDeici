"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Quanto riquadro occupa il lato più lungo del prodotto: uguale per tutti, con un filo d'aria ai bordi. */
const FILL = 0.94;
/** Oltre questo ingrandimento la foto di Amazon (500 px) si vedrebbe sgranata. */
const MAX_ZOOM = 3;
const SAMPLE = 120;
/** Sotto questo valore un punto non è più fondo bianco. */
const WHITE = 248;

/** Trova il prodotto dentro il margine bianco della foto e lo porta alla misura comune, centrato e mai tagliato. */
function fit(img: HTMLImageElement): CSSProperties | undefined {
  const longest = Math.max(img.naturalWidth, img.naturalHeight);
  const width = Math.round((img.naturalWidth / longest) * SAMPLE);
  const height = Math.round((img.naturalHeight / longest) * SAMPLE);
  if (!width || !height) return;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, width, height);
  context.drawImage(img, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (Math.min(data[i]!, data[i + 1]!, data[i + 2]!) >= WHITE) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < 0) return;
  // Un punto in più per lato: il rimpicciolimento può nascondere un bordo sottile.
  left = Math.max(0, left - 1);
  top = Math.max(0, top - 1);
  right = Math.min(width, right + 2);
  bottom = Math.min(height, bottom + 2);
  const zoom = Math.min(MAX_ZOOM, (FILL * SAMPLE) / Math.max(right - left, bottom - top));
  const shift = (middle: number, size: number) => `${((size / 2 - middle) / SAMPLE) * 100}%`;
  return { transform: `scale(${zoom.toFixed(3)}) translate(${shift((left + right) / 2, width)}, ${shift((top + bottom) / 2, height)})` };
}

/** Foto servita da Amazon, mai copiata né modificata: cambia solo la grandezza con cui si vede. Il riquadro dev'essere quadrato. */
export function ProductPhoto({ src, alt = "", size, eager = false }: { src: string; alt?: string; size: number; eager?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [style, setStyle] = useState<CSSProperties>();
  const measure = () => {
    const img = ref.current;
    if (!img?.complete || !img.naturalWidth) return;
    try {
      setStyle(fit(img));
    } catch {
      // Senza misura la foto resta intera, alla grandezza di partenza.
    }
  };
  // La foto può essere arrivata prima che la pagina fosse interattiva.
  useEffect(measure, [src]);
  return (
    <img ref={ref} className="photo" src={src} alt={alt} width={size} height={size} style={style} onLoad={measure}
      crossOrigin="anonymous" loading={eager ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" />
  );
}
