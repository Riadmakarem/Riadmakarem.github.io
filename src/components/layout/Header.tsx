"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappUrl } from "@/data/site";

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navItems = [
    { id: "about", label: dict.nav.about },
    { id: "experience", label: dict.nav.experience },
    { id: "projects", label: dict.nav.projects },
    { id: "services", label: dict.nav.services },
    { id: "skills", label: dict.nav.skills },
  ];

  const themeLabels = {
    toggle: dict.actions.toggleTheme,
    light: dict.actions.lightMode,
    dark: dict.actions.darkMode,
  };

  const contactHref = whatsappUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "glass border-b border-border"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Logo locale={locale} />

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label={dict.nav.about}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative text-sm font-medium text-muted transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-brand-2 after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LocaleSwitcher current={locale} label={dict.actions.switchLanguage} />
          <ThemeToggle labels={themeLabels} />
          <a
            href={contactHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            {dict.actions.getInTouch}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle labels={themeLabels} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? dict.actions.closeMenu : dict.actions.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Painel mobile */}
      <div
        className={`overflow-hidden border-t border-border transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[80vh]" : "max-h-0"
        }`}
      >
        <div className="container-page flex flex-col gap-2 py-6">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="rounded-xl px-2 py-3 text-lg font-medium text-foreground transition-colors hover:bg-card"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 flex items-center justify-between">
            <LocaleSwitcher
              current={locale}
              label={dict.actions.switchLanguage}
            />
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white"
            >
              {dict.actions.getInTouch}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
