"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandIcon } from "@/components/icons/BrandIcons";
import { socials } from "@/data/socials";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Project } from "@/data/types";

const githubUrl =
  socials.find((s) => s.icon === "github")?.href ?? "https://github.com/Riadmakarem";

export function Projects({
  locale,
  dict,
  projects,
}: {
  locale: Locale;
  dict: Dictionary;
  projects: Project[];
}) {
  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category))),
    [projects],
  );
  const [filter, setFilter] = useState<string>("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter],
  );

  const filters = ["all", ...categories];

  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={dict.projects.eyebrow}
          title={dict.projects.title}
          subtitle={dict.projects.subtitle}
        />

        {projects.length === 0 ? (
          <p className="mt-12 text-lg text-muted">{dict.projects.empty}</p>
        ) : (
          <>
            <Reveal delay={120}>
              <div className="mt-10 flex flex-wrap gap-2">
                {filters.map((cat) => {
                  const isActive = filter === cat;
                  const label =
                    cat === "all"
                      ? dict.projects.filterAll
                      : dict.projects.categories[
                      cat as keyof typeof dict.projects.categories
                      ];
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilter(cat)}
                      aria-pressed={isActive}
                      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${isActive
                        ? "border-brand bg-brand text-white"
                        : "border-border bg-card text-muted hover:border-brand hover:text-foreground"
                        }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((project, index) => (
                <Reveal key={project.slug} delay={index * 80}>
                  <ProjectCard project={project} locale={locale} dict={dict} />
                </Reveal>
              ))}
            </div>
          </>
        )}

        <Reveal delay={160}>
          <div className="mt-12">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-brand-2 transition-colors hover:text-brand"
            >
              <BrandIcon name="github" className="h-5 w-5" />
              {dict.projects.allRepos}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  locale,
  dict,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <article className="surface surface-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title[locale]}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/25 via-background to-accent/25">
            <span className="font-mono text-5xl font-bold text-brand-2/70">
              {project.title[locale].charAt(0)}
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium capitalize text-muted backdrop-blur">
          {dict.projects.categories[project.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-semibold">{project.title[locale]}</h3>
          {project.year ? (
            <span className="text-sm text-muted">{project.year}</span>
          ) : null}
        </div>

        <p className="leading-relaxed text-muted">{project.description[locale]}</p>

        {project.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-border px-2 py-0.5 text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-4 pt-2">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-2 transition-colors hover:text-brand"
            >
              {dict.projects.viewProject}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : null}
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-foreground"
            >
              <BrandIcon name="github" className="h-4 w-4" />
              {dict.projects.viewCode}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
