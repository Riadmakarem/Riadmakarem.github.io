/**
 * Configuração central de internacionalização (i18n).
 * O site é bilíngue: Português (pt) e Inglês (en).
 * Como usamos export estático, cada locale vira uma rota estática: /pt e /en.
 */

export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

/** Estrutura para qualquer conteúdo que precise existir nos dois idiomas. */
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Nome do idioma exibido no seletor. */
export const localeNames: Record<Locale, string> = {
  pt: "Português",
  en: "English",
};

/** Rótulo curto usado no botão do seletor de idioma. */
export const localeShort: Record<Locale, string> = {
  pt: "PT",
  en: "EN",
};

/** Valor do atributo `lang` do HTML por locale. */
export const htmlLang: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};

/** Valor de `og:locale` por idioma. */
export const ogLocale: Record<Locale, string> = {
  pt: "pt_BR",
  en: "en_US",
};

/** Valor de `hreflang` usado nas tags alternates de SEO. */
export const hrefLang: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};
