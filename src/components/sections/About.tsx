import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div
              className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-brand/25 to-accent/25 blur-2xl"
              aria-hidden
            />
            {/* Cartão estilo janela de código */}
            <div className="surface overflow-hidden p-5 font-mono text-sm shadow-xl">
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-muted">riad.ts</span>
              </div>
              <pre className="overflow-x-auto leading-relaxed">
                <code>
                  <span className="text-accent">const</span>{" "}
                  <span className="text-brand-2">dev</span> = {"{"}
                  {"\n"}  name: <span className="text-emerald-400">{`"${siteConfig.name}"`}</span>,
                  {"\n"}  role: <span className="text-emerald-400">{`"${siteConfig.jobTitle[locale]}"`}</span>,
                  {"\n"}  startup: <span className="text-emerald-400">{`"${siteConfig.startup.name}"`}</span>,
                  {"\n"}  based: <span className="text-emerald-400">{`"${dict.about.location}"`}</span>,
                  {"\n"}  focus: [<span className="text-emerald-400">{`"web"`}</span>,{" "}
                  <span className="text-emerald-400">{`"ux"`}</span>,{" "}
                  <span className="text-emerald-400">{`"motion"`}</span>],
                  {"\n"}  available: <span className="text-brand-2">true</span>,
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>

            <Image
              src="/images/toad.png"
              width={96}
              height={96}
              alt=""
              aria-hidden
              className="absolute -bottom-6 -right-4 h-20 w-20 animate-float opacity-90 drop-shadow-[0_0_18px_rgba(77,139,255,0.5)]"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-5">
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-brand-2" aria-hidden />
              {dict.about.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {dict.about.title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="text-lg font-medium text-brand-2">{dict.about.role}</p>
          </Reveal>

          <div className="flex flex-col gap-4">
            {dict.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={220 + index * 80}>
                <p className="leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={420}>
            <div className="mt-2">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
                {dict.about.followMe}
              </p>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
