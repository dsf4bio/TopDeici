import assert from "node:assert/strict";
import { test } from "node:test";
import { fitDescription, hasRealBrand } from "./seo.ts";

test("hasRealBrand scarta i segnaposto di Amazon", () => {
  assert.equal(hasRealBrand("Generico"), false);
  assert.equal(hasRealBrand(" generic "), false);
  assert.equal(hasRealBrand(""), false);
  assert.equal(hasRealBrand("Philips"), true);
});

test("fitDescription accorcia a parola intera entro 160 caratteri", () => {
  const long = "La classifica dei migliori prodotti ".repeat(10);
  const out = fitDescription(long);
  assert.ok(out.length <= 160 && out.endsWith("…"));
  assert.equal(fitDescription("Breve."), "Breve.");
});
