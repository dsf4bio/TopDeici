"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const COOKIE = "consenso";
const REOPEN = "topdieci:consenso";
/** Il Garante vieta di richiedere il consenso prima di sei mesi. I cookie statistici durano altrettanto. */
const SIX_MONTHS = 15_552_000;

type Choice = "si" | "no";
type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag } & Record<`ga-disable-${string}`, boolean>;

const page = () => window as unknown as AnalyticsWindow;

const readChoice = () => (document.cookie.match(/(?:^|; )consenso=(si|no)(?:;|$)/)?.[1] as Choice | undefined) ?? null;

/** Google riceve solo la pagina e la campagna: mai il testo cercato né i prodotti di una lista condivisa. */
function publicAddress(address: string): string {
  const url = new URL(address);
  for (const name of [...url.searchParams.keys()]) if (!name.startsWith("utm_")) url.searchParams.delete(name);
  if (url.pathname.startsWith("/l/")) url.pathname = "/l";
  url.hash = "";
  return url.href;
}

function startAnalytics(id: string, address: object): Gtag {
  const w = page();
  if (w.gtag) return w.gtag;
  const queue: unknown[] = (w.dataLayer ??= []);
  // Lo script di Google legge l'oggetto arguments, non un array.
  const gtag: Gtag = (w.gtag = function () { queue.push(arguments); });
  const settings = { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: SIX_MONTHS };
  gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  // Prima di "js": quel comando avvia lo script, che senza impostazioni conta da solo una visita con l'indirizzo intero.
  gtag("set", { ...settings, ...address, page_referrer: document.referrer && publicAddress(document.referrer) });
  gtag("js", new Date());
  gtag("config", id, settings);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
  return gtag;
}

function removeAnalyticsCookies() {
  const names = document.cookie.split("; ").map((c) => c.split("=")[0]!).filter((name) => /^_ga(_|$)/.test(name));
  const labels = location.hostname.split(".");
  const domains = ["", ...labels.map((_, i) => `; domain=.${labels.slice(i).join(".")}`)];
  for (const name of names) for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
}

/** Chiede il permesso prima di qualsiasi cookie statistico: niente di Google viene caricato finché non si accetta. */
export function Consenso({ analyticsId }: { analyticsId: string }) {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    setChoice(saved);
    setOpen(!saved);
    const reopen = () => setOpen(true);
    window.addEventListener(REOPEN, reopen);
    return () => window.removeEventListener(REOPEN, reopen);
  }, []);

  useEffect(() => {
    if (choice !== "si") return;
    const address = { page_location: publicAddress(location.href), page_title: pathname.startsWith("/l/") ? "/l" : pathname };
    // Nella pagina di ricerca Google non c'è: i suoi eventi automatici leggono il testo cercato dall'indirizzo.
    if (pathname === "/cerca") {
      if (!page().gtag) return;
      page()[`ga-disable-${analyticsId}`] = true;
      // È l'unico modo per togliere dalla pagina uno script già caricato.
      location.reload();
      return;
    }
    // Dopo la prima pagina i cambi di indirizzo li conta Google (misurazione avanzata): inviarli anche da qui li raddoppia.
    const started = Boolean(page().gtag);
    const gtag = startAnalytics(analyticsId, address);
    if (started) gtag("set", address);
    else gtag("event", "page_view", address);
  }, [choice, pathname, analyticsId]);

  function decide(next: Choice) {
    document.cookie = `${COOKIE}=${next}; path=/; max-age=${SIX_MONTHS}; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
    setOpen(false);
    if (next === "no" && choice === "si") {
      page()[`ga-disable-${analyticsId}`] = true;
      removeAnalyticsCookies();
      // Toglie dalla pagina lo script di Google.
      location.reload();
      return;
    }
    setChoice(next);
  }

  if (!open) return null;
  return (
    <section aria-label="Scelta sui cookie" className="consent">
      {/* Chiudere vale come rifiuto. Se la scelta c'è già, resta com'è. */}
      <button type="button" className="consent-close" aria-label={choice ? "Chiudi" : "Chiudi e rifiuta"} onClick={() => (choice ? setOpen(false) : decide("no"))}>
        <span aria-hidden="true">×</span>
      </button>
      <h2>Possiamo contare le visite?</h2>
      <p>
        Con il tuo consenso usiamo i cookie di Google Analytics per capire quali classifiche sono utili. Niente pubblicità, e le tue
        ricerche non vengono inviate a Google. Se rifiuti o chiudi con la X restano solo gli strumenti tecnici e il sito funziona allo
        stesso modo. <Link href="/cookie">Cookie policy</Link>
      </p>
      {choice && <p><strong>Scelta attuale: statistiche {choice === "si" ? "accettate" : "rifiutate"}.</strong></p>}
      {/* Stesso aspetto per le due risposte: nessuna va favorita. */}
      <div className="consent-actions">
        <button type="button" className="btn btn-ghost" onClick={() => decide("no")}>Rifiuta</button>
        <button type="button" className="btn btn-ghost" onClick={() => decide("si")}>Accetta</button>
      </div>
    </section>
  );
}

export function ConsensoButton() {
  return <button type="button" className="footer-button" onClick={() => window.dispatchEvent(new Event(REOPEN))}>Preferenze cookie</button>;
}
