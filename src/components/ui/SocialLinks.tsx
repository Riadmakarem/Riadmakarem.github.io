import { socials } from "@/data/socials";
import { BrandIcon } from "@/components/icons/BrandIcons";

type SocialLinksProps = {
  className?: string;
  itemClassName?: string;
  iconClassName?: string;
};

/** Lista de links de redes sociais/contato com ícones de marca. */
export function SocialLinks({
  className = "",
  itemClassName = "",
  iconClassName = "h-5 w-5",
}: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand-2 ${itemClassName}`}
          >
            <BrandIcon name={social.icon} className={iconClassName} />
          </a>
        </li>
      ))}
    </ul>
  );
}
