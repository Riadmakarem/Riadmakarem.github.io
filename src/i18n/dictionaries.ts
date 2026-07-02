import type { Locale } from "./config";
import { pt } from "./dictionaries/pt";
import { en } from "./dictionaries/en";

const dictionaries = { pt, en } as const;

/** Formato do dicionário (derivado do pt-BR). */
export type Dictionary = typeof pt;

/**
 * Retorna o dicionário de textos para o idioma informado.
 * Como o conteúdo é pequeno e estático, importamos os dois de uma vez.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
