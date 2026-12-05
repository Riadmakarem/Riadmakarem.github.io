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
 *    title: {
 *      pt: "Meu Projeto",
 *      en: "My Project",
 *    },
 *    category: "web",                          // "web" | "design" | "app" | "system" | "automation" | "branding"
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
    slug: "plataforma-ensino-online",
    title: {
      pt: "Plataforma de Ensino Online com IA",
      en: "AI-Powered Online Learning Platform",
    },
    category: "system",
    tags: ["AI", "LMS", "Dashboard"],
    year: 2025,
    featured: true,
    description: {
      pt: "Plataforma completa para professores e instituições criarem, gerenciarem e venderem cursos online. Inclui gestão de cursos e videoaulas, acompanhamento de progresso, avaliações e dashboards. Integra IA para gerar conteúdos didáticos, um tutor inteligente e trilhas de aprendizagem adaptativas por aluno.",
      en: "A comprehensive platform that enables educators and institutions to create, manage, and sell online courses. It includes course and video lesson management, progress tracking, assessments, and dashboards. AI-powered capabilities include educational content generation, an intelligent tutor, and adaptive learning paths tailored to each student.",
    },
  },
  {
    slug: "sistema-biblioteca-ciesa",
    title: {
      pt: "Sistema de Biblioteca",
      en: "Library Management System",
    },
    category: "system",
    tags: ["Dashboard", "CRUD", "Auth"],
    year: 2025,
    featured: true,
    description: {
      pt: "Sistema de gestão da biblioteca do CIESA: cadastro de acervo, controle de empréstimos e devoluções, perfis de acesso (administrador, bibliotecário, professor e aluno) e dashboard responsivo.",
      en: "A library management system for CIESA featuring collection cataloging, loan and return tracking, role-based access for administrators, librarians, teachers, and students, and a responsive dashboard.",
    },
  },
  {
    slug: "sistema-estoque-acai",
    title: {
      pt: "Sistema de Estoque — Açaí",
      en: "Inventory Management System — Açaí",
    },
    category: "system",
    tags: ["Inventory", "Orders", "Real-time"],
    year: 2025,
    featured: true,
    description: {
      pt: "Sistema de controle de estoque e entregas para uma operação de açaí: gestão de insumos e produtos, controle de pedidos e acompanhamento do fluxo de entrega.",
      en: "An inventory and delivery management system for an açaí business, with stock control for ingredients and products, order management, and delivery tracking.",
    },
  },
  {
    slug: "controle-acesso-catracas",
    title: {
      pt: "Controle de Acesso — Catracas",
      en: "Turnstile Access Control System",
    },
    category: "system",
    tags: ["Access Control", "IoT", "Logs"],
    year: 2025,
    description: {
      pt: "Sistema de controle de acesso físico por catracas: registro de entradas e saídas, controle automatizado e histórico de movimentação, ideal para instituições de ensino.",
      en: "A turnstile-based physical access control system with entry and exit logs, automated access management, and a complete activity history, designed for educational institutions.",
    },
  },
  {
    slug: "chatbot-whatsapp",
    title: {
      pt: "Chatbot WhatsApp",
      en: "WhatsApp Chatbot",
    },
    category: "automation",
    tags: ["WhatsApp", "Automation", "Leads"],
    year: 2025,
    featured: true,
    description: {
      pt: "Chatbot integrado ao WhatsApp para automatizar o primeiro atendimento, responder dúvidas frequentes e capturar e qualificar leads automaticamente.",
      en: "A WhatsApp chatbot that automates initial customer interactions, answers frequently asked questions, and captures and qualifies leads.",
    },
  },
];

/** Projetos marcados como destaque (mantém a ordem do array acima). */
export const featuredProjects = projects.filter((p) => p.featured);
