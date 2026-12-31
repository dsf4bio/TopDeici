import assert from "node:assert/strict";
import { test } from "node:test";
import { benefitsOf, blurbOf, descriptionOf, shortTitle, splitFeature } from "./testi";

// Punti elenco reali di Amazon.it.
const rhox = [
  "PICCOLO ALTOPARLANTE, SUONO COMPATTO – Con una potenza di picco di 12 W (6 W RMS), la soundbar Rhox offre un audio nitido",
  "POTENZA STEREO – Anche se la soundbar Rhox sembra un unico altoparlante PC, in realtà contiene due altoparlanti integrati.",
  "SPETTACOLO DI LUCI – Una soundbar da PC con la barra luminosa; con le luci RGB regolabili in 6 diverse modalità",
  "COMANDI A PORTATA DI MANO – Con la grande manopola illuminata al centro della soundbar Rhox, hai il pieno controllo sul volume",
];

test("titoletti in maiuscolo diventano vantaggi leggibili", () => {
  assert.deepEqual(benefitsOf(rhox), ["Piccolo altoparlante, suono compatto", "Potenza stereo", "Spettacolo di luci"]);
});

test("mezza descrizione dal quarto punto elenco", () => {
  assert.equal(blurbOf(rhox), "Con la grande manopola illuminata al centro della soundbar Rhox, hai il pieno controllo sul volume");
});

test("titoletto tra parentesi 【】", () => {
  assert.deepEqual(splitFeature("【Materiali di Alta Qualità】Rivestimento ceramico privo di PFAS"), {
    head: "Materiali di Alta Qualità",
    body: "Rivestimento ceramico privo di PFAS",
  });
});

test("senza titoletto: la prima frase", () => {
  assert.deepEqual(benefitsOf(["Soundbar 2.1 con Subwoofer Wireless", "Sound bar a due vie con subwoofer wireless. Collegamento HDMI ARC."]), [
    "Soundbar 2.1 con Subwoofer Wireless",
    "Sound bar a due vie con subwoofer wireless",
  ]);
});

test("titolo esplicativo senza l'elenco di parole chiave", () => {
  assert.equal(
    shortTitle("GXTrust Rhox Soundbar PC Illuminata RGB, 12W Casse PC Stereo, Nero/Grigio | Speaker con Illuminazione Regolabile, Jack 3.5 mm"),
    "GXTrust Rhox Soundbar PC Illuminata RGB, 12W Casse PC Stereo, Nero/Grigio",
  );
  assert.equal(shortTitle("DENON DHT-S316 Soundbar 2.1 con Subwoofer Wireless, Nero"), "DENON DHT-S316 Soundbar 2.1 con Subwoofer Wireless, Nero");
});

test("caratteri decorativi, titoletti lunghi in maiuscolo, domande e minuscole iniziali", () => {
  assert.deepEqual(benefitsOf(["𝐂𝐚𝐩𝐚𝐜𝐢𝐭à 𝐟𝐥𝐞𝐬𝐬𝐢𝐛𝐢𝐥𝐞 𝐝𝐚 𝟖,𝟔𝐋: due cestelli", "Utilizzi ancora gli utensili manuali tradizionali? Scopri il trapano", "DURATA DELLA BATTERIA DI 40 ORE E RICARICA RAPIDA: con 40 ore di musica"]), [
    "Capacità flessibile da 8,6L",
    "Durata della batteria di 40 ore e ricarica rapida",
  ]);
  assert.equal(blurbOf(["a", "b", "c", "Doppio cestello – cestelli lavabili in lavastoviglie"]), "Cestelli lavabili in lavastoviglie");
  assert.deepEqual(benefitsOf(["Schermo IPS da 21,5 pollici.Applicazioni per PC"]), ["Schermo IPS da 21,5 pollici"]);
});

test("titoletti generici come 'Contenuto' non sono vantaggi", () => {
  assert.deepEqual(benefitsOf(["Contenuto: soundbar, telecomando, cavo HDMI", "Dolby Atmos – suono avvolgente", "Garanzia: 2 anni"]), ["Dolby Atmos"]);
});

test("descrizione per la finestra: spiegazioni dei punti elenco, tagliata a fine parola", () => {
  const d = descriptionOf(rhox)!;
  assert.ok(d.startsWith("Con una potenza di picco di 12 W"));
  assert.ok(d.length <= 421);
  assert.equal(descriptionOf(["Utilizzi ancora il cacciavite? Prova questo"]), undefined);
});

test("la descrizione non ripete i vantaggi", () => {
  const f = ["Pasti completi ed equilibrati sono più facili che mai: Supporta una cucina bilanciata", "Doppia resistenza – Il cestello inferiore ha due resistenze."];
  assert.equal(descriptionOf(f, 420, ["Pasti completi ed equilibrati sono più facili che mai: Supporta una cucina bilanciata"]), "Il cestello inferiore ha due resistenze.");
});
