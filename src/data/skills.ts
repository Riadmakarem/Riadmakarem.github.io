import type { Skill } from "./types";

/**
 * Tecnologias exibidas na seção "Skills".
 * `icon` é a chave mapeada para um SVG em src/components/icons/SkillIcons.tsx.
 */
export const skills: Skill[] = [
  {
    name: "HTML",
    icon: "html",
    color: "#E44D26",
    description: {
      pt: "Linguagem de marcação para estruturar e organizar o conteúdo de páginas web.",
      en: "Markup language to structure and organize the content of web pages.",
    },
  },
  {
    name: "CSS",
    icon: "css",
    color: "#2965F1",
    description: {
      pt: "Linguagem de estilo para definir a aparência e o layout de páginas web.",
      en: "Style language to define the appearance and layout of web pages.",
    },
  },
  {
    name: "JavaScript",
    icon: "javascript",
    color: "#F7DF1E",
    description: {
      pt: "Linguagem de programação para criar interatividade e dinamismo em páginas web.",
      en: "Programming language to add interactivity and dynamism to web pages.",
    },
  },
  {
    name: "Python",
    icon: "python",
    color: "#3776AB",
    description: {
      pt: "Linguagem versátil para desenvolvimento web, automação e ciência de dados.",
      en: "Versatile language for web development, automation and data science.",
    },
  },
  {
    name: "Flutter",
    icon: "flutter",
    color: "#02569B",
    description: {
      pt: "Framework do Google para desenvolvimento de aplicativos nativos multiplataforma.",
      en: "Google's framework for building natively compiled cross-platform apps.",
    },
  },
  {
    name: "Dart",
    icon: "dart",
    color: "#0175C2",
    description: {
      pt: "Linguagem de programação criada pelo Google, usada principalmente com Flutter.",
      en: "Programming language created by Google, mainly used with Flutter.",
    },
  },
  {
    name: "Node.js",
    icon: "nodejs",
    color: "#339933",
    description: {
      pt: "Runtime JavaScript para desenvolvimento de aplicações server-side e APIs.",
      en: "JavaScript runtime for building server-side applications and APIs.",
    },
  },
];
