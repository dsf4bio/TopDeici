import assert from "node:assert/strict";
import { test } from "node:test";
import { getCategories, getPendingCategories } from "./catalog";
import { modelKey, pertinent } from "./pertinenza";

const cat = (slug: string) => [...getCategories(), ...getPendingCategories()].find((c) => c.slug === slug)!;

// Titoli reali restituiti da Amazon.it per le categorie in attesa (dicembre 2026).
const casi: [string, string, boolean][] = [
  ["lettiere-autopulenti", "Filtri di ricambio a carbone attivo per lettiera automatica autopulente", false],
  ["lettiere-autopulenti", "PETKIT N60 Deodorante per Purobot Ultra e Purobot Max PRO 2 Toilette per gatti", false],
  ["lettiere-autopulenti", "Hzuaneri Mobile Lettiera per Gatti, Mobiletto Lettiera Gatto", false],
  ["condizionatori-portatili", "Yogi Tea Blueberry Sage Stress Relief – 16 bustine da tè", false],
  ["condizionatori-portatili", "De'Longhi Pinguino PAC N82 Eco, Condizionatore Portatile, 9800 BTU/h", true],
  ["nas", "KabelDirekt – Cavo Ethernet CAT7 10Gbit/s – 30m, nylon", false],
  ["nas", "Synology DiskStation DS224+ NAS a 2 alloggiamenti", true],
  ["radio-dab", "JBL Tuner 3, Radio Bluetooth Portatile, DAB/DAB+/FM, Nero", true],
  ["radio-dab", "Retekess TR604 Radio Portatile, Radio FM Portatile(Nero)", false],
  ["fitness-tracker", "Xiaomi Redmi Watch 6 Active, Fitness Tracker, Batteria 18 Giorno, Nero", true],
  ["fitness-tracker", "Cinturino Garmin vívosmart 5 band, Silicone, Black (S/M)", false],
  ["tavolette-grafiche", "Apple iPad con chip A16: display Liquid Retina da 11'', 128 GB", false],
  ["macchine-cucire", "Juki Piedino per cerniera per macchine serie TL", false],
  ["macchine-cucire", "Macchina da cucire Singer-M1605", true],
  ["piumoni", "Utopia Bedding Piumino Caldo Letto Matrimoniale, 220x240 cm, Bianco", true],
  ["piumoni", "Franco Set copripiumino e lenzuola, in microfibra, nero", false],
  ["casseforti", "Highttoy Salvadanaio Elettronico Bambina con Codice", false],
  ["casseforti", "Viro - Casasicura, Cassaforte a Muro, Meccanica da Incasso", true],
  ["gasatori-acqua", "BRITA Caraffa filtrante acqua Marella (2.4L) incl. 12 x BRITA filtri", false],
  ["gasatori-acqua", "SodaStream Gasatore d’acqua Terra, include cilindro di Co2", true],
  ["gelatiere", "HAIWILL 4 contenitori di ricambio per Ninja Creami Swirl NC701EU", false],
  ["visori-vr", "DESTEK Cuscinetto rinfrescante compatibile con Quest 2", false],
  ["levigatrici", "3M Ultra Durable - Disco abrasivo in ceramica, grana 120, 10 pezzi", false],
  ["levigatrici", "DEWALT Levigatrice rotorbitale 126 mm, DWE6423-QS", true],
  ["seghetti-alternativi", "Bosch Professional 06015A5104 Seghe Alternative GST 18V Li S", true],
  ["seghetti-alternativi", "Makita Sega recipro a batteria, djr186rt", false],
  ["bidoni-aspiratutto", "Kärcher aspiratore solidi liquidi WD 2 Plus V-12/4/18/C, filtro a cartuccia", true],
  ["frigoriferi-portatili", "TONTON Cavo di prolunga universale da 12 V/24 V, 3,5 m, per scatola frigo", false],
  ["frigoriferi-portatili", "Arebos Frigo portatile a compressore 35 L | 12/24 V 230 V", true],
  ["giochi-da-tavolo", "Editrice Giochi, Risiko, Giochi da Tavolo, Risiko Classico 2023", true],
  ["giochi-da-tavolo", "LEGO Ideas Central Perk, Set con l'Iconico Caffè e 7 Minifigure", false],
  ["tiragraffi", "FEANDREA Tiragraffi, Albero per Gatti con Piazzola XXL in Peluche", true],
  ["cantinette-vino", "Cecotec Cantinetta 98 Bottiglie Bolero Grand Sommelier 98000 Black", true],
];

for (const [slug, title, atteso] of casi) {
  test(`${slug}: ${title.slice(0, 50)}`, () => assert.equal(pertinent(title, cat(slug)), atteso));
}

test("varianti dello stesso modello hanno la stessa chiave", () => {
  assert.equal(
    modelKey("Apple iPad con chip A16: display Liquid Retina da 11'', 128 GB, Wi Fi, Blu", "Apple"),
    modelKey("Apple iPad con chip A16: display Liquid Retina da 11'', 256 GB, Wi Fi, Argento", "Apple"),
  );
  assert.notEqual(modelKey("Xiaomi Redmi Watch 6 Active", "Xiaomi"), modelKey("Xiaomi Redmi Watch 6 Lite", "Xiaomi"));
});

test("accessori dei monopattini esclusi", () => {
  const c = { name: "Monopattini elettrici", query: "monopattino elettrico" };
  assert.equal(pertinent("CHICLEW Borsa Monopattino Elettrico Universale, Borsa Scooter Rimovibile", c), false);
  assert.equal(pertinent("Amitor 8 1/2x2 Gomme Monopattino Elettrico,8,5 Pollici Copertone e Camera d'aria", c), false);
  assert.equal(pertinent("HITWAY H10 Monopattino Elettrico Adulto, Motor 500W, 90KM/110 KM Autonomia", c), true);
});

test("dotazioni incluse e sinonimi non sono accessori", () => {
  assert.equal(pertinent("【Con borsa inclusa】Proiettore 4K 900ANSI 1080P Full HD Auto Focus", { name: "Videoproiettori", query: "videoproiettore", match: ["proiettore"] }), true);
  assert.equal(pertinent("JACO Aura SX2 Pompa d'aria portatile per pneumatici senza fili Compressore", { name: "Compressori portatili", query: "compressore portatile" }), true);
});
