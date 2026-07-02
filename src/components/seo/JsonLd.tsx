import { siteConfig } from "@/data/site";
import { socials } from "@/data/socials";
import { htmlLang, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Dados estruturados (schema.org) para Person + WebSite — melhora o SEO. */
export function JsonLd({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: `${siteConfig.url}/${locale}/`,
    image: `${siteConfig.url}/images/riad-avatar.webp`,
    jobTitle: siteConfig.jobTitle[locale],
    worksFor: {
      "@type": "Organization",
      name: siteConfig.startup.name,
    },
    knowsAbout: [
      "Web Development",
      "Front-end Development",
      "Full Stack Development",
      "UX Design",
      "UI Design",
    ],
    sameAs: socials
      .filter((social) => social.icon !== "whatsapp")
      .map((social) => social.href),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: htmlLang[locale],
    description: dict.meta.description,
    author: { "@type": "Person", name: siteConfig.name },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([person, website]) }}
    />
  );
}
