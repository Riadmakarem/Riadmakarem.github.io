"use client";

import { useState } from "react";
import {
  Bot,
  Globe,
  LayoutDashboard,
  Package,
  PenTool,
  ScanLine,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Skill } from "@/data/types";

const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  "layout-dashboard": LayoutDashboard,
  users: Users,
  sparkles: Sparkles,
  bot: Bot,
  "scan-line": ScanLine,
  package: Package,
  "pen-tool": PenTool,
};

export function Skills({
  locale,
  dict,
  skills,
}: {
  locale: Locale;
  dict: Dictionary;
  skills: Skill[];
}) {
  const [active, setActive] = useState<number | null>(null);
  const activeSkill = active !== null ? skills[active] : null;

  return (
    <section id="skills" className="scroll-mt-24 bg-card py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow={dict.skills.eyebrow}
            title={dict.skills.title}
            subtitle={dict.skills.subtitle}
          />

          <div className="mt-8 min-h-[9rem] rounded-2xl border border-border bg-background p-6">
            {activeSkill ? (
              <>
                <p className="text-lg font-semibold text-brand-2">
                  {activeSkill.name[locale]}
                </p>
                <p className="mt-2 leading-relaxed text-muted">
                  {activeSkill.description[locale]}
                </p>
              </>
            ) : (
              <p className="text-muted">{dict.skills.hint}</p>
            )}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {skills.map((skill, index) => {
            const isActive = index === active;
            const Icon = iconMap[skill.icon] ?? Sparkles;
            return (
              <li key={skill.icon}>
                <Reveal delay={index * 60}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                    aria-label={skill.name[locale]}
                    className={`flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-2xl border bg-background p-4 text-center transition-all duration-300 hover:-translate-y-1 ${isActive
                        ? "border-brand text-brand-2"
                        : "border-border text-muted"
                      }`}
                  >
                    <Icon className="h-8 w-8" />
                    <span className="text-xs font-medium leading-tight text-foreground">
                      {skill.name[locale]}
                    </span>
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
