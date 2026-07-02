import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  /** id opcional aplicado ao <h2> (útil para aria-labelledby). */
  headingId?: string;
};

/** Cabeçalho reutilizável de seção: eyebrow + título + subtítulo. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  headingId,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center" : "items-start"
      }`}
    >
      {eyebrow ? (
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-6 bg-brand-2" aria-hidden />
            {eyebrow}
          </span>
        </Reveal>
      ) : null}

      <Reveal delay={80}>
        <h2
          id={headingId}
          className="text-4xl font-bold tracking-tight sm:text-5xl"
        >
          {title}
        </h2>
      </Reveal>

      {subtitle ? (
        <Reveal delay={160}>
          <p
            className={`max-w-2xl text-lg leading-relaxed text-muted ${
              isCenter ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
