import type { Localized } from "@/i18n/config";

/** Redes sociais / canais de contato exibidos no site. */
export interface SocialLink {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "instagram" | "whatsapp";
}

/** Um item da linha do tempo de experiência profissional. */
export interface Experience {
  /** Nome da empresa (usado também como rótulo do seletor). */
  company: string;
  /** Cargo/função. */
  role: Localized;
  /** Período, ex: "Jul 2025 — Presente". */
  period: Localized;
  /** Descrição do que foi feito. */
  description: Localized;
  /** Marque como `true` se for a experiência atual. */
  current?: boolean;
  /** Cor de destaque (hex) usada no card. */
  color?: string;
}

/** Chave do ícone do serviço (mapeada para um ícone no componente Services). */
export type ServiceIcon = "design" | "development" | "motion";

/** Um serviço oferecido. */
export interface Service {
  icon: ServiceIcon;
  title: Localized;
  description: Localized;
}

/** Categorias usadas para filtrar/organizar projetos. */
export type ProjectCategory = "web" | "design" | "app" | "branding";

/** Um projeto do portfólio. */
export interface Project {
  /** Identificador único e estável (usado em chaves/URLs). */
  slug: string;
  /** Título exibido. */
  title: string;
  /** Descrição curta nos dois idiomas. */
  description: Localized;
  /** Categoria principal. */
  category: ProjectCategory;
  /** Tecnologias/etiquetas. */
  tags: string[];
  /** Link para o projeto ao vivo (opcional). */
  href?: string;
  /** Link para o repositório (opcional). */
  repo?: string;
  /** Imagem de capa em /public/images/projects/... (opcional). */
  image?: string;
  /** Destaque na home. */
  featured?: boolean;
  /** Ano de conclusão. */
  year?: number;
}

/** Uma tecnologia/skill exibida na seção de conhecimentos. */
export interface Skill {
  name: string;
  /** Cor da marca (hex) usada no ícone e no destaque. */
  color: string;
  /** Chave do ícone (mapeada para um SVG no componente Skills). */
  icon: string;
  /** Descrição nos dois idiomas. */
  description: Localized;
}
