import type { Project } from "./types";

/**
 * =============================================================================
 *  PROJETOS DO PORTFÓLIO
 * =============================================================================
 *  Para ADICIONAR um projeto, copie o modelo abaixo e cole dentro do array,
 *  preenchendo os campos. Para REMOVER, apague o bloco correspondente.
 *
 *  Modelo:
 *  {
 *    slug: "meu-projeto",                     // único, sem espaços
 *    title: "Meu Projeto",
 *    category: "web",                          // "web" | "design" | "app" | "branding"
 *    tags: ["Next.js", "TypeScript"],
 *    year: 2026,
 *    featured: true,                           // aparece em destaque
 *    href: "https://link-do-projeto.com",     // opcional (projeto ao vivo)
 *    repo: "https://github.com/user/repo",     // opcional (código-fonte)
 *    image: "/images/projects/meu-projeto.webp", // opcional (capa)
 *    description: {
 *      pt: "Descrição em português.",
 *      en: "Description in English.",
 *    },
 *  },
 *
 *  Dica: coloque as capas em /public/images/projects/ (formato .webp de
 *  preferência) e referencie por "/images/projects/arquivo.webp".
 * =============================================================================
 */
export const projects: Project[] = [
  {
    slug: "steam-redesign",
    title: "Steam",
    category: "web",
    tags: ["HTML", "Sass", "JavaScript"],
    year: 2025,
    featured: true,
    href: "https://efront-steam.vercel.app/",
    description: {
      pt: "Redesign da loja Steam com foco em layout responsivo e microinterações. Feito em HTML, Sass e JavaScript.",
      en: "Redesign of the Steam store focused on responsive layout and microinteractions. Built with HTML, Sass and JavaScript.",
    },
  },
  {
    slug: "teslabank",
    title: "TeslaBank",
    category: "web",
    tags: ["HTML", "Sass", "JavaScript"],
    year: 2025,
    featured: true,
    description: {
      pt: "Landing page de um banco digital, com identidade moderna e animações. Feita em HTML, Sass e JavaScript.",
      en: "Landing page for a digital bank, with a modern identity and animations. Built with HTML, Sass and JavaScript.",
    },
  },
  {
    slug: "codelab",
    title: "CodeLab",
    category: "design",
    tags: ["UX", "UI", "Behance"],
    year: 2025,
    featured: false,
    href: "https://www.behance.net/codelabstudio",
    description: {
      pt: "Coleção de projetos de UX/UI Design desenvolvidos por mim, publicados no Behance.",
      en: "A collection of UX/UI design projects I've created, published on Behance.",
    },
  },
];

/** Projetos marcados como destaque (mantém a ordem do array acima). */
export const featuredProjects = projects.filter((p) => p.featured);
