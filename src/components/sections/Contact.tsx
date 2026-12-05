import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { BrandIcon } from "@/components/icons/BrandIcons";
import { whatsappUrl } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Contact({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const message =
    locale === "pt"
      ? "Olá Riad! Vamos conversar sobre um projeto?"
      : "Hi Riad! I'd like to discuss a project with you.";
  const href = whatsappUrl(message);

  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-brand/10 via-card to-accent/10 p-10 text-center sm:p-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
            aria-hidden
          />
          <Reveal>
            <span className="eyebrow justify-center">
              <span className="h-px w-6 bg-brand-2" aria-hidden />
              {dict.contact.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              {dict.contact.title}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
              {dict.contact.subtitle}
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-col items-center gap-8">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-brand/25 transition-transform hover:scale-[1.03]"
              >
                <BrandIcon name="whatsapp" className="h-6 w-6" />
                {dict.contact.cta}
              </a>
              <SocialLinks className="justify-center" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
