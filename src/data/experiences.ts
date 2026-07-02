import type { Experience } from "./types";

/**
 * Experiências profissionais, da mais recente para a mais antiga.
 * Marque `current: true` na experiência atual.
 */
export const experiences: Experience[] = [
  {
    company: "Escrita360",
    current: true,
    color: "#0066FF",
    role: {
      pt: "UX Designer & Desenvolvedor Full Stack",
      en: "UX Designer & Full Stack Developer",
    },
    period: {
      pt: "Jul 2025 — Presente",
      en: "Jul 2025 — Present",
    },
    description: {
      pt: "Atuei como freelancer na Escrita360, participando da criação do app de leitura e escrita de livros digitais e do desenvolvimento de interfaces web e mobile. A Escrita360 é uma plataforma inovadora que transforma a forma como as pessoas corrigem redações, oferecendo uma experiência única e intuitiva.",
      en: "Worked as a freelancer at Escrita360, helping build the digital book reading and writing app and developing web and mobile interfaces. Escrita360 is an innovative platform that reshapes how people review essays, offering a unique and intuitive experience.",
    },
  },
  {
    company: "Datacon",
    color: "#00BCD4",
    role: {
      pt: "Desenvolvedor Full Stack",
      en: "Full Stack Developer",
    },
    period: {
      pt: "Jan 2025 — Jun 2025",
      en: "Jan 2025 — Jun 2025",
    },
    description: {
      pt: "Desenvolvedor na Datacon, empresa especializada em soluções de gestão e análise de dados. Fui responsável por dashboards interativos, sistemas de coleta e processamento de dados e pela criação de APIs robustas para integração entre plataformas.",
      en: "Developer at Datacon, a company specialized in data management and analytics solutions. I was responsible for interactive dashboards, data collection and processing systems, and building robust APIs for cross-platform integration.",
    },
  },
  {
    company: "E-commerce",
    color: "#986DFF",
    role: {
      pt: "Desenvolvedor Web",
      en: "Web Developer",
    },
    period: {
      pt: "Jan 2025 — Jun 2025",
      en: "Jan 2025 — Jun 2025",
    },
    description: {
      pt: "Desenvolvedor Web em um projeto de e-commerce, responsável pela criação do site e pela implementação de funcionalidades que melhoraram a experiência de compra dos usuários.",
      en: "Web Developer on an e-commerce project, responsible for building the site and implementing features that improved the users' shopping experience.",
    },
  },
];
