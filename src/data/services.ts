import type { Service } from "./types";

/** Serviços oferecidos, exibidos na seção "Serviços". */
export const services: Service[] = [
  {
    icon: "design",
    title: {
      pt: "UX / UI Design",
      en: "UX / UI Design",
    },
    description: {
      pt: "Desenho interfaces claras, objetivas e intuitivas, pensadas para a melhor experiência do usuário.",
      en: "I design clear, intuitive interfaces with a strong focus on usability and user experience.",
    },
  },
  {
    icon: "development",
    title: {
      pt: "Desenvolvimento",
      en: "Development",
    },
    description: {
      pt: "Desenvolvo sites profissionais, blogs, SaaS, landing pages, e-commerce e outras aplicações web performáticas.",
      en: "I build high-performance websites and web applications, including corporate websites, blogs, SaaS platforms, landing pages, and e-commerce stores.",
    },
  },
  {
    icon: "motion",
    title: {
      pt: "Motion & Interação",
      en: "Motion & Interaction",
    },
    description: {
      pt: "Crio interações e animações entre elementos que transmitem modernidade e prendem a atenção do usuário.",
      en: "I create interactions and animations that give digital products a modern feel and keep users engaged.",
    },
  },
];
