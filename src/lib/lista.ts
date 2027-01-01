/**
 * Codice breve di una lista condivisa: /l/<codice>. Contiene gli ASIN, quindi non serve salvare nulla sui server
 * e il link non scade mai. Gli ASIN iniziano con "B0": gli altri otto caratteri stanno in sette se si usano anche
 * le minuscole. Solo lettere e cifre, perché le chat tagliano gli altri segni in fondo ai link.
 * Le liste con un ASIN diverso (es. i libri) restano scritte per intero, separate da punti.
 */
const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const SHORT = 7;
const ASIN = /^[A-Z0-9]{10}$/;
export const MAX_SHARED = 50;

const valid = (asins: string[]) => [...new Set(asins.filter((a) => ASIN.test(a)))].slice(0, MAX_SHARED);

export function listCode(asins: string[]): string {
  const list = valid(asins);
  if (!list.every((a) => a.startsWith("B0"))) return list.join(".");
  return list
    .map((a) => {
      let rest = parseInt(a.slice(2), 36);
      let code = "";
      for (let i = 0; i < SHORT; i++) {
        code = ALPHABET[rest % 62] + code;
        rest = Math.floor(rest / 62);
      }
      return code;
    })
    .join("");
}

export function parseListCode(code: string): string[] {
  if (code.includes(".") || ASIN.test(code)) return valid(code.split("."));
  if (code.length % SHORT || !/^[0-9A-Za-z]+$/.test(code)) return [];
  return valid(
    code.match(/.{7}/g)!.map((part) => {
      const n = [...part].reduce((sum, c) => sum * 62 + ALPHABET.indexOf(c), 0);
      return `B0${n.toString(36).toUpperCase().padStart(8, "0")}`;
    }),
  );
}
