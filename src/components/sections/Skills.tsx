"use client";

import { useState } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillIcon } from "@/components/icons/SkillIcons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Skill } from "@/data/types";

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
                <p
                  className="text-lg font-semibold"
                  style={{ color: activeSkill.color }}
                >
                  {activeSkill.name}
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

        <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4">
          {skills.map((skill, index) => {
            const isActive = index === active;
            return (
              <li key={skill.name}>
                <Reveal delay={index * 60}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                    aria-label={skill.name}
                    className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl border bg-background p-4 transition-all duration-300 hover:-translate-y-1"
                    style={{
                      borderColor: isActive ? skill.color : "var(--border)",
                    }}
                  >
                    <SkillIcon name={skill.icon} className="h-10 w-10" />
                    <span className="text-xs font-medium text-muted">
                      {skill.name}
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
