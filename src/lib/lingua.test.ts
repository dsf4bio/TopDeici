import assert from "node:assert/strict";
import { test } from "node:test";
import { CATEGORIES } from "../content/categorie";
import { deiMigliori, migliori, minuscola } from "./lingua";

const cat = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!;

test("articolo e preposizione seguono il genere della categoria", () => {
  assert.equal(migliori(cat("friggitrici-ad-aria"), 10), "Le 10 migliori friggitrici ad aria");
  assert.equal(deiMigliori(cat("friggitrici-ad-aria"), 10), "delle 10 migliori friggitrici ad aria");
  assert.equal(migliori(cat("monitor"), 7), "I 7 migliori monitor");
  assert.equal(deiMigliori(cat("monitor")), "dei migliori monitor");
  assert.equal(migliori(cat("smart-tv"), 10), "Le 10 migliori smart TV");
  assert.equal(migliori(cat("lampadine-smart"), 10), "Le 10 migliori lampadine e luci smart");
});

test("le sigle restano maiuscole", () => {
  assert.equal(minuscola("SSD esterni"), "SSD esterni");
  assert.equal(minuscola("Hub e docking station USB-C"), "hub e docking station USB-C");
  assert.equal(minuscola("E-book reader"), "e-book reader");
});

test("ogni categoria produce un titolo", () => {
  for (const c of CATEGORIES) assert.match(migliori(c, 10), /^(I|Le) 10 migliori \S/);
});
