"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeShort, type Locale } from "@/i18n/config";

/** Alterna o idioma entre /pt e /en, preservando o caminho atual. */
export function LocaleSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname() ?? `/${current}/`;

  function pathFor(locale: Locale) {
    const rest = pathname.replace(/^\/(pt|en)(?=\/|$)/, "");
    return `/${locale}${rest || "/"}`;
  }

  function remember(locale: Locale) {
    try {
      localStorage.setItem("preferred-locale", locale);
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-full border border-border bg-card p-0.5 text-sm font-semibold"
    >
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={pathFor(locale)}
            hrefLang={locale}
            aria-current={active ? "true" : undefined}
            onClick={() => remember(locale)}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              active
                ? "bg-brand text-white"
                : "text-muted hover:text-foreground"
            }`}
          >
            {localeShort[locale]}
          </Link>
        );
      })}
    </div>
  );
}
