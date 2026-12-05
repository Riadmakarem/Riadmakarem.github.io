"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Experience as ExperienceItem } from "@/data/types";

export function Experience({
  locale,
  dict,
  experiences,
}: {
  locale: Locale;
  dict: Dictionary;
  experiences: ExperienceItem[];
}) {
  const [active, setActive] = useState(0);
  const current = experiences[active];

  return (
    <section id="experience" className="scroll-mt-24 bg-card py-24">
      <div className="container-page">
        <SectionHeading eyebrow={dict.experience.eyebrow} title={dict.experience.title} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
          <div
            role="tablist"
            aria-label={dict.experience.selectCompany}
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {experiences.map((exp, index) => {
              const isActive = index === active;
              return (
                <button
                  key={exp.company.en}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`shrink-0 rounded-xl border-l-2 px-5 py-4 text-left transition-colors lg:shrink ${isActive
                    ? "border-brand bg-background text-foreground"
                    : "border-transparent text-muted hover:bg-background/60 hover:text-foreground"
                    }`}
                  style={isActive ? { borderColor: exp.color } : undefined}
                >
                  <span className="block font-semibold">{exp.company[locale]}</span>
                  <span className="text-sm text-muted">{exp.period[locale]}</span>
                </button>
              );
            })}
          </div>

          <Reveal key={active} className="surface p-6 sm:p-8">
            <div role="tabpanel" className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold">{current.role[locale]}</h3>
                {current.current ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {dict.experience.current}
                  </span>
                ) : null}
              </div>
              <p
                className="text-lg font-medium"
                style={{ color: current.color }}
              >
                {current.company[locale]}
              </p>
              <p className="text-sm text-muted">{current.period[locale]}</p>
              <p className="leading-relaxed text-muted">
                {current.description[locale]}
              </p>
              {current.href ? (
                <a
                  href={current.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-2 transition-colors hover:text-brand"
                >
                  {dict.experience.visitSite}
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
