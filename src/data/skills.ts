import type { Skill } from "./types";

/**
 * Capacidades / soluções que o Riad desenvolve (seção "Skills").
 * `icon` é a chave de um ícone lucide, mapeado em src/components/sections/Skills.tsx.
 */
export const skills: Skill[] = [
  {
    icon: "globe",
    name: { pt: "Sites & Landing Pages", en: "Websites & Landing Pages" },
    description: {
      pt: "Sites institucionais e landing pages rápidas, responsivas e feitas para converter.",
      en: "Fast, responsive business websites and landing pages designed to convert.",
    },
  },
  {
    icon: "layout-dashboard",
    name: { pt: "Sistemas de Gestão", en: "Management Systems" },
    description: {
      pt: "Sistemas web completos com dashboards, relatórios e controle de permissões por perfil.",
      en: "Comprehensive web applications with dashboards, reporting, and role-based access control.",
    },
  },
  {
    icon: "users",
    name: { pt: "CRM & Vendas", en: "CRM & Sales" },
    description: {
      pt: "CRM comercial com gestão de leads, funil de vendas, follow-ups e métricas.",
      en: "Sales CRM with lead management, pipeline tracking, follow-ups, and performance metrics.",
    },
  },
  {
    icon: "sparkles",
    name: { pt: "Soluções com IA", en: "AI Solutions" },
    description: {
      pt: "Automação e recursos inteligentes com IA, como geração de conteúdo e trilhas adaptativas.",
      en: "AI-powered automation and intelligent features, such as content generation and adaptive learning paths.",
    },
  },
  {
    icon: "bot",
    name: { pt: "Chatbots & Automação", en: "Chatbots & Automation" },
    description: {
      pt: "Chatbots no WhatsApp para atendimento automático e captura de leads.",
      en: "WhatsApp chatbots for automated customer support and lead capture.",
    },
  },
  {
    icon: "scan-line",
    name: { pt: "Controle de Acesso", en: "Access Control" },
    description: {
      pt: "Controle de acesso automatizado por catracas, com registro e histórico de movimentação.",
      en: "Automated turnstile access control with entry logs and a complete access history.",
    },
  },
  {
    icon: "package",
    name: { pt: "Estoque & Entregas", en: "Inventory & Delivery" },
    description: {
      pt: "Controle de estoque em tempo real, gestão de pedidos e logística de entrega.",
      en: "Real-time inventory tracking, order management, and delivery logistics.",
    },
  },
  {
    icon: "pen-tool",
    name: { pt: "UX / UI Design", en: "UX / UI Design" },
    description: {
      pt: "Interfaces intuitivas, modernas e acessíveis, com foco na experiência do usuário.",
      en: "Modern, intuitive, and accessible interfaces designed with a strong focus on user experience.",
    },
  },
];
