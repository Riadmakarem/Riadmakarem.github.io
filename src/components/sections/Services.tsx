import { Code2, PenTool, Sparkles, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Service, ServiceIcon } from "@/data/types";

const iconMap: Record<ServiceIcon, LucideIcon> = {
  design: PenTool,
  development: Code2,
  motion: Sparkles,
};

export function Services({
  locale,
  dict,
  services,
}: {
  locale: Locale;
  dict: Dictionary;
  services: Service[];
}) {
  return (
    <section id="services" className="scroll-mt-24 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={dict.services.eyebrow}
          title={dict.services.title}
          subtitle={dict.services.subtitle}
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.icon} delay={index * 120}>
                <article className="surface surface-hover group h-full p-8">
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand-2 transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">
                    {service.title[locale]}
                  </h3>
                  <p className="leading-relaxed text-muted">
                    {service.description[locale]}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
