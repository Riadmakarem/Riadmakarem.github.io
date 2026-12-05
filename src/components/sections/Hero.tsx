import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { Typewriter } from "@/components/ui/Typewriter";
import { BrandIcon } from "@/components/icons/BrandIcons";
import { whatsappUrl } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const message =
    locale === "pt"
      ? "Olá Riad! Vi seu portfólio e gostaria de conversar sobre um projeto."
      : "Hi Riad! I came across your portfolio and would like to discuss a project.";
  const contactHref = whatsappUrl(message);
  const avatarAlt =
    locale === "pt"
      ? "Ilustração estilizada de Riad Makarem"
      : "Stylized illustration of Riad Makarem";

  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 animate-glow-pulse rounded-full bg-brand/20 blur-3xl"
        aria-hidden
      />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {dict.hero.badge}
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {dict.hero.titleLead}{" "}
              <span className="text-gradient">{dict.hero.titleHighlight}</span>{" "}
              {dict.hero.titleTail}.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 min-h-[4.5em] max-w-xl text-lg leading-relaxed text-muted sm:min-h-[3.5em]">
              <Typewriter text={dict.hero.subtitle} />
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition-transform hover:scale-[1.03]"
              >
                <BrandIcon name="whatsapp" className="h-5 w-5" />
                {dict.hero.ctaPrimary}
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-6 py-3.5 font-semibold text-foreground transition-colors hover:border-brand hover:text-brand-2"
              >
                {dict.hero.ctaSecondary}
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="mx-auto">
          <div className="relative animate-float">
            <div
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand/40 to-accent/40 blur-2xl"
              aria-hidden
            />
            <Image
              src="/images/riad-avatar.webp"
              width={820}
              height={1230}
              priority
              alt={avatarAlt}
              className="relative w-[260px] rounded-[1.75rem] border border-border-strong object-cover shadow-2xl sm:w-[320px] lg:w-[360px]"
            />
          </div>
        </Reveal>
      </div>

      <Reveal delay={500}>
        <div className="container-page mt-16 hidden justify-center sm:flex">
          <span className="text-xs uppercase tracking-[0.2em] text-muted">
            {dict.hero.scroll}
          </span>
        </div>
      </Reveal>
    </section>
  );
}
