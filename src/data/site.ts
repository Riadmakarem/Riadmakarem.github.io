import type { Localized } from "@/i18n/config";

/**
 * Configuração global do site. Ajuste estes valores para atualizar
 * informações que aparecem em vários lugares (SEO, contato, rodapé, etc).
 */
export const siteConfig = {
  /** Nome completo. */
  name: "Riad Makarem",
  /** Marca curta / handle. */
  brand: "riadcode",
  /** Cargo exibido, nos dois idiomas. */
  jobTitle: {
    pt: "Full Stack Developer & UX Designer",
    en: "Full Stack Developer & UX Designer",
  } satisfies Localized,
  /** URL canônica de produção (sem barra no final). */
  url: "https://riadcode.com.br",
  /** Domínio (usado no CNAME e em textos). */
  domain: "riadcode.com.br",
  /** Localização exibida. Ajuste para sua cidade se quiser (ex: "Manaus, AM · Brasil"). */
  location: {
    pt: "Brasil",
    en: "Brazil",
  } satisfies Localized,
  /** Número de WhatsApp em formato internacional (DDI + DDD + número). */
  whatsapp: "5592981244044",
  /** ID de medição do Google Analytics (GA4). */
  analyticsId: "G-BPWETJ8NPC",
  /** Startup da qual é co-fundador. */
  startup: {
    name: "ChronoKairo",
  },
  /** Ano de início (usado no copyright). */
  since: 2025,
} as const;

/** Monta o link do WhatsApp com uma mensagem opcional pré-preenchida. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
