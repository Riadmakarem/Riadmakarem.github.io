import type { SocialLink } from "./types";
import { siteConfig } from "./site";

/** Links de redes sociais e contato. A ordem aqui é a ordem de exibição. */
export const socials: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/Riadmakarem",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/riad-makarem/",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/makaremriad/",
    icon: "instagram",
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${siteConfig.whatsapp}`,
    icon: "whatsapp",
  },
];
