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
    title: "Plataforma de Ensino Online com IA",
    category: "system",
    tags: ["AI", "LMS", "Dashboard"],
    year: 2025,
    featured: true,
    description: {
      pt: "Plataforma completa para professores e instituições criarem, gerenciarem e venderem cursos online. Inclui gestão de cursos e videoaulas, acompanhamento de progresso, avaliações e dashboards. Integra IA para gerar conteúdos didáticos, um tutor inteligente e trilhas de aprendizagem adaptativas por aluno.",
      en: "A complete platform for teachers and institutions to create, manage and sell online courses. It includes course and video-lesson management, progress tracking, assessments and dashboards. It integrates AI to generate learning content, an intelligent tutor and adaptive learning paths per student.",
    },
  },
  {
    slug: "sistema-biblioteca-ciesa",
    title: "Sistema de Biblioteca",
    category: "system",
    tags: ["Dashboard", "CRUD", "Auth"],
    year: 2025,
    featured: true,
    description: {
      pt: "Sistema de gestão da biblioteca do CIESA: cadastro de acervo, controle de empréstimos e devoluções, perfis de acesso (administrador, bibliotecário, professor e aluno) e dashboard responsivo.",
      en: "Library management system for CIESA: catalog registration, loan and return control, role-based access (admin, librarian, teacher and student) and a responsive dashboard.",
    },
  },
  {
    slug: "sistema-estoque-acai",
    title: "Sistema de Estoque — Açaí",
    category: "system",
    tags: ["Inventory", "Orders", "Realtime"],
    year: 2025,
    featured: true,
    description: {
      pt: "Sistema de controle de estoque e entregas para uma operação de açaí: gestão de insumos e produtos, controle de pedidos e acompanhamento do fluxo de entrega.",
      en: "Inventory and delivery management system for an açaí business: ingredient and product control, order management and delivery flow tracking.",
    },
  },
  {
    slug: "controle-acesso-catracas",
    title: "Controle de Acesso — Catracas",
    category: "system",
    tags: ["Access Control", "IoT", "Logs"],
    year: 2025,
    description: {
      pt: "Sistema de controle de acesso físico por catracas: registro de entradas e saídas, controle automatizado e histórico de movimentação, ideal para instituições de ensino.",
      en: "Turnstile-based physical access control system: entry and exit logging, automated control and movement history, ideal for educational institutions.",
    },
  },
  {
    slug: "chatbot-whatsapp",
    title: "Chatbot WhatsApp",
    category: "automation",
    tags: ["WhatsApp", "Automation", "Leads"],
    year: 2025,
    featured: true,
    description: {
      pt: "Chatbot integrado ao WhatsApp para automatizar o primeiro atendimento, responder dúvidas frequentes e capturar e qualificar leads automaticamente.",
      en: "WhatsApp-integrated chatbot that automates first contact, answers FAQs and automatically captures and qualifies leads.",
    },
  },
];

/** Projetos marcados como destaque (mantém a ordem do array acima). */
export const featuredProjects = projects.filter((p) => p.featured);
