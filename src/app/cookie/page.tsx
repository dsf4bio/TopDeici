import { DocPage } from "@/components/DocPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cookie policy",
  description: "Quali cookie usa TopDieci, a cosa servono, quanto durano e come cambiare la tua scelta.",
  path: "/cookie",
});

export default function CookiePage() {
  return (
    <DocPage title="Cookie policy" path="/cookie" eyebrow="Cookie e tecnologie simili" updated="1 gennaio 2027">
      <p>
        TopDieci usa pochi strumenti tecnici e, solo se accetti, i cookie statistici di Google Analytics. Nessun cookie pubblicitario
        o di profilazione.
      </p>
      <h2>Strumenti tecnici</h2>
      <p>Servono al funzionamento del sito e non richiedono il consenso.</p>
      <ul>
        <li><code>consenso</code>: cookie che ricorda la tua scelta sulle statistiche. Dura sei mesi.</li>
        <li>
          <code>topdieci:preferiti</code>: i prodotti che salvi con il cuore. Restano nella memoria del tuo browser finché non li togli
          e non vengono inviati a noi, a meno che tu non condivida la lista.
        </li>
      </ul>
      <h2>Cookie statistici</h2>
      <p>
        Sono di Google Analytics e si attivano solo se premi &ldquo;Accetta&rdquo;. Ci dicono quante persone visitano il sito e quali
        pagine sono utili. Non inviamo a Google il testo delle ricerche e non usiamo le funzioni pubblicitarie.
      </p>
      <ul>
        <li><code>_ga</code>: distingue un visitatore dall&apos;altro con un codice casuale. Dura sei mesi dall&apos;ultima visita.</li>
        <li><code>_ga_</code> seguito da un codice: tiene insieme le pagine di una stessa visita. Dura sei mesi dall&apos;ultima visita.</li>
      </ul>
      <p>Google spiega come tratta i dati nella sua <a href="https://policies.google.com/privacy" rel="noopener">informativa</a>.</p>
      <h2>Come cambiare idea</h2>
      <p>
        Premi &ldquo;Preferenze cookie&rdquo; in fondo a ogni pagina. Se passi a &ldquo;Rifiuta&rdquo;, cancelliamo i cookie statistici dal
        tuo browser. Se rifiuti o chiudi il riquadro con la X, non te lo chiediamo di nuovo per sei mesi.
      </p>
      <h2>Statistiche sui clic</h2>
      <p>
        Misuriamo quante volte vengono premuti i pulsanti verso Amazon con una richiesta anonima al nostro server, senza cookie e
        senza identificativi del dispositivo.
      </p>
      <h2>Amazon</h2>
      <p>
        Quando apri un link verso Amazon.it, Amazon può impostare propri cookie, anche per attribuirci l&apos;eventuale acquisto. Questi
        cookie sono gestiti da Amazon sul proprio sito e sono regolati dalla sua informativa.
      </p>
      <p>
        Le foto dei prodotti arrivano dai server di immagini di Amazon: sono semplici immagini, senza cookie né sistemi di
        tracciamento.
      </p>
    </DocPage>
  );
}
