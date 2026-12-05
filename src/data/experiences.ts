import type { Experience } from "./types";

/**
 * Experiências profissionais, da mais recente para a mais antiga.
 * Marque `current: true` na experiência atual. Use `href` para linkar o site ao vivo.
 */
export const experiences: Experience[] = [
  {
    company: {
      pt: "Centro Educacional Século",
      en: "Centro Educacional Século",
    },
    color: "#00A3FF",
    href: "https://seculomanaus.com/",
    role: {
      pt: "Desenvolvedor Full Stack",
      en: "Full Stack Developer",
    },
    period: {
      pt: "2025",
      en: "2025",
    },
    description: {
      pt: "Desenvolvi o site institucional e sistemas internos para o Centro Educacional Século, escola de tempo integral em Manaus com forte foco em tecnologia e inovação. Traduzi o posicionamento de 'escola do futuro' em uma presença digital moderna e criei ferramentas como avaliações com apoio de IA, portal de inscrição e CMS de conteúdo.",
      en: "Developed the official website and internal systems for Centro Educacional Século, a full-time school in Manaus with a strong focus on technology and innovation. Translated the school's 'school of the future' vision into a modern digital presence and built tools such as AI-assisted assessments, an enrollment portal, and a content management system (CMS).",
    },
  },
  {
    company: {
      pt: "CIESA",
      en: "CIESA",
    },
    color: "#00BCD4",
    href: "http://ciesa.br/",
    role: {
      pt: "Desenvolvedor Full Stack",
      en: "Full Stack Developer",
    },
    period: {
      pt: "2025",
      en: "2025",
    },
    description: {
      pt: "Desenvolvi o portal institucional e sistemas para o CIESA — Centro Universitário do Amazonas, com quase 40 anos de história. Estruturei um catálogo amplo de cursos integrado ao sistema da instituição e desenvolvi o sistema de gestão da biblioteca.",
      en: "Developed the website and internal systems for CIESA, a higher education institution in Amazonas with a nearly 40-year history. The work included an extensive course catalog integrated with the institution's system and a custom library management system.",
    },
  },
  {
    company: {
      pt: "CMS de Postagens",
      en: "Content Management System",
    },
    color: "#986DFF",
    role: {
      pt: "Desenvolvedor Full Stack",
      en: "Full Stack Developer",
    },
    period: {
      pt: "2025",
      en: "2025",
    },
    description: {
      pt: "Desenvolvi um CMS de gestão de conteúdo para que a equipe de comunicação atualize banners, notícias e posts de blog do site sem depender de desenvolvedores. A interface foi pensada para usuários não técnicos, agilizando a publicação de conteúdo.",
      en: "Developed a content management system (CMS) that enables the communications team to update banners, news articles, and blog posts without relying on developers. The interface was designed for non-technical users, streamlining content publishing.",
    },
  },
];
