import assert from "node:assert/strict";
import { test } from "node:test";
import { listCode, parseListCode } from "./lista";

test("il codice breve restituisce gli stessi prodotti nello stesso ordine", () => {
  const asins = ["B0DYV7QX6V", "B000000000", "B0ZZZZZZZZ", "B09ZBC24KY"];
  const code = listCode(asins);
  assert.match(code, /^[0-9A-Za-z]{28}$/);
  assert.deepEqual(parseListCode(code), asins);
});

test("gli ASIN che non iniziano con B0 restano per intero", () => {
  for (const asins of [["8804668237"], ["B0DYV7QX6V", "8804668237"]]) assert.deepEqual(parseListCode(listCode(asins)), asins);
});

test("i codici rovinati non danno prodotti", () => {
  for (const code of ["", "abc", "zzzzzzz", "00000-0", "<script>"]) assert.deepEqual(parseListCode(code), []);
});
