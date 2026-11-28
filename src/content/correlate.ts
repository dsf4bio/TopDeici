// Gruppi di classifiche davvero affini, anche tra aree diverse, scelti a mano.
// Servono per i link "Ti potrebbe servire anche" in fondo a ogni classifica:
// aiutano chi legge a trovare prodotti complementari e Google a scoprire tutte le pagine.
// Una categoria può stare in più gruppi; l'ordine conta (i primi sono i più vicini).

export const GRUPPI: string[][] = [
  // Audio
  ["cuffie-wireless", "auricolari-bluetooth", "cuffie-conduzione-ossea", "altoparlanti-bluetooth", "cuffie-ufficio", "cuffie-gaming"],
  ["smart-tv", "soundbar", "streaming-tv", "videoproiettori", "smart-speaker"],
  ["giradischi", "altoparlanti-bluetooth", "soundbar"],
  // Telefono, foto, energia
  ["smartphone", "smartwatch", "power-bank", "auricolari-bluetooth", "supporti-smartphone-auto"],
  ["fotocamere-mirrorless", "action-cam", "droni", "ssd-esterni"],
  ["power-bank", "power-station", "avviatori-emergenza", "mantenitori-carica"],
  ["power-station", "tende-campeggio", "zaini-trekking", "borracce-termiche"],
  // Casa intelligente e sicurezza
  ["smart-speaker", "lampadine-smart", "termostati-smart", "serrature-smart", "videocitofoni-smart"],
  ["videocamere-sicurezza", "videocitofoni-smart", "serrature-smart", "baby-monitor", "telecamere-animali", "dashcam"],
  // Computer e postazione
  ["notebook", "monitor", "mouse-wireless", "tastiere-meccaniche", "hub-usb-c", "zaini-porta-pc"],
  ["monitor", "bracci-monitor", "scrivanie-regolabili", "sedie-ergonomiche", "lampade-scrivania", "webcam"],
  ["ssd-esterni", "hard-disk-esterni", "hub-usb-c", "notebook"],
  ["stampanti-multifunzione", "scanner-documenti", "distruggidocumenti", "etichettatrici"],
  ["router-wifi", "streaming-tv", "smart-speaker", "videocamere-sicurezza"],
  ["tablet", "ebook-reader", "notebook", "smartphone"],
  ["webcam", "cuffie-ufficio", "lampade-scrivania", "monitor"],
  // Gaming
  ["console-portatili", "controller", "cuffie-gaming", "monitor-gaming", "volanti-simulatori"],
  ["mouse-gaming", "tastiere-gaming", "cuffie-gaming", "monitor-gaming", "sedie-gaming"],
  ["sedie-gaming", "sedie-ergonomiche", "scrivanie-regolabili"],
  // Pulizia
  ["robot-aspirapolvere", "aspirapolvere-senza-filo", "lavapavimenti", "pulitori-vapore", "aspirapolvere-auto"],
  ["pulitori-vapore", "lavapavimenti", "ferri-da-stiro", "idropulitrici"],
  // Clima e aria
  ["purificatori-aria", "deumidificatori", "umidificatori", "ventilatori"],
  ["stufette-elettriche", "scaldasonno", "termofori", "termostati-smart"],
  ["ventilatori", "lampade-antizanzare", "deumidificatori"],
  // Notte
  ["materassi", "topper-materasso", "cuscini", "scaldasonno"],
  // Caffè
  ["macchine-caffe-superautomatiche", "macchine-caffe-espresso", "macchine-caffe-capsule", "macinacaffe"],
  // Cucina
  ["friggitrici-ad-aria", "fornetti-elettrici", "forni-microonde", "piastre-grill"],
  ["robot-da-cucina", "impastatrici-planetarie", "frullatori", "macchine-pane", "macchine-pasta-fresca"],
  ["frullatori", "estrattori-succo", "robot-da-cucina"],
  ["impastatrici-planetarie", "macchine-pane", "macchine-pasta-fresca", "forni-microonde"],
  ["set-pentole", "coltelli-da-cucina", "piastre-grill", "affettatrici"],
  ["affettatrici", "macchine-sottovuoto", "coltelli-da-cucina"],
  ["bollitori-elettrici", "tostapane", "macchine-caffe-capsule"],
  ["barbecue", "piastre-grill", "coltelli-da-cucina"],
  // Bellezza e cura personale
  ["spazzolini-elettrici", "idropulsori", "spazzole-viso"],
  ["rasoi-elettrici", "regolabarba", "epilatori-luce-pulsata"],
  ["asciugacapelli", "piastre-capelli", "spazzole-viso"],
  // Salute e benessere
  ["misuratori-pressione", "bilance-smart", "smartwatch", "aerosol"],
  ["massaggiatori", "pistole-massaggio", "elettrostimolatori", "termofori"],
  // Sport
  ["tapis-roulant", "cyclette", "manubri-regolabili", "tappetini-yoga", "bilance-smart"],
  ["orologi-gps-running", "smartwatch", "cuffie-conduzione-ossea", "borracce-termiche"],
  ["zaini-trekking", "tende-campeggio", "borracce-termiche", "orologi-gps-running"],
  ["monopattini-elettrici", "biciclette-elettriche", "caschi-moto"],
  ["racchette-padel", "borracce-termiche", "pistole-massaggio"],
  // Auto e moto
  ["dashcam", "supporti-smartphone-auto", "adattatori-carplay", "compressori-portatili"],
  ["compressori-portatili", "avviatori-emergenza", "mantenitori-carica", "aspirapolvere-auto"],
  ["caschi-moto", "interfoni-moto", "mantenitori-carica"],
  // Giardino e fai da te
  ["tosaerba-elettrici", "robot-tagliaerba", "decespugliatori", "tagliasiepi", "soffiatori"],
  ["motoseghe", "tagliasiepi", "decespugliatori", "soffiatori"],
  ["trapani-avvitatori", "smerigliatrici", "valigette-utensili", "livelle-laser"],
  ["piscine-fuori-terra", "barbecue", "idropulitrici", "robot-tagliaerba"],
  // Bambini
  ["passeggini", "seggiolini-auto", "marsupi", "culle-co-sleeping"],
  ["tiralatte", "sterilizzatori-biberon", "seggioloni", "baby-monitor"],
  ["baby-monitor", "culle-co-sleeping", "umidificatori"],
  ["biciclette-bambini", "monopattini-elettrici", "seggiolini-auto"],
  // Animali
  ["fontanelle-gatti", "distributori-cibo-animali", "telecamere-animali", "trasportini-animali"],
  ["cucce-cani", "tosatrici-animali", "trasportini-animali", "telecamere-animali"],
];

/** Fino a `max` categorie affini, dalle più vicine (prima i gruppi in cui compare per primi). */
export function correlate(slug: string, max = 6): string[] {
  const out: string[] = [];
  // Due passate: prima i vicini immediati in ogni gruppo, poi il resto, così più gruppi sono rappresentati.
  const groups = GRUPPI.filter((g) => g.includes(slug));
  for (let round = 0; round < 6 && out.length < max; round++) {
    for (const g of groups) {
      const others = g.filter((s) => s !== slug);
      const s = others[round];
      if (s && !out.includes(s)) out.push(s);
      if (out.length >= max) break;
    }
  }
  return out;
}
