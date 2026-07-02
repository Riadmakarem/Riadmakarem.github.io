import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { siteConfig } from "@/data/site";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const copyrightYears =
    year > siteConfig.since ? `${siteConfig.since}–${year}` : `${siteConfig.since}`;

  const navItems = [
    { id: "about", label: dict.nav.about },
    { id: "experience", label: dict.nav.experience },
    { id: "projects", label: dict.nav.projects },
    { id: "services", label: dict.nav.services },
    { id: "skills", label: dict.nav.skills },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo locale={locale} />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {dict.footer.tagline}
            </p>
            <SocialLinks className="mt-2" iconClassName="h-5 w-5" />
          </div>

          <nav aria-label={dict.footer.sections} className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {dict.footer.sections}
            </p>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-muted transition-colors hover:text-brand-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {dict.contact.eyebrow}
            </p>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-brand-2"
            >
              WhatsApp
            </a>
            <span className="text-sm text-muted">{dict.about.location}</span>
            <span className="text-sm text-muted">{siteConfig.startup.name}</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>
            © {copyrightYears} {siteConfig.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
