import Link from "next/link";
import type { Locale } from "@/i18n/config";

/**
 * Logo em texto ("riad </>") — adapta-se aos dois temas sem depender de imagem.
 */
export function Logo({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <Link
      href={`/${locale}/`}
      aria-label="riad — home"
      className={`group inline-flex items-baseline gap-0.5 text-2xl font-extrabold tracking-tight ${className ?? ""}`}
    >
      <span className="text-foreground">riad</span>
      <span className="font-mono text-brand-2 transition-transform duration-300 group-hover:translate-x-0.5">
        &lt;/&gt;
      </span>
    </Link>
  );
}
