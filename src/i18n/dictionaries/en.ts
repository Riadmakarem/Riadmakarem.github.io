import type { pt } from "./pt";

/**
 * UI strings in English.
 * Typed as `typeof pt` so TypeScript guarantees it has exactly the same keys.
 */
export const en: typeof pt = {
  meta: {
    title: "Riad Makarem — Full Stack Developer & UX Designer",
    description:
      "Full Stack Developer and UX Designer creating modern, fast, and accessible digital experiences through thoughtful design and well-crafted code.",
    ogAlt: "Riad Makarem — Full Stack Developer & UX Designer",
  },

  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    services: "Services",
    skills: "Skills",
    contact: "Contact",
  },

  actions: {
    toggleTheme: "Toggle theme",
    lightMode: "Switch to light mode",
    darkMode: "Switch to dark mode",
    switchLanguage: "Switch language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "Back to top",
    skipToContent: "Skip to content",
    getInTouch: "Get in touch",
  },

  hero: {
    badge: "Available for new projects",
    titleLead: "Turning ideas into",
    titleHighlight: "meaningful digital",
    titleTail: "experiences",
    subtitle:
      "I bring together design, development, and product thinking to create digital experiences that help your business stand out.",
    ctaPrimary: "Let's talk",
    ctaSecondary: "View projects",
    scroll: "Scroll to explore",
  },

  about: {
    eyebrow: "Who I am",
    title: "Riad Makarem",
    role: "Full Stack Developer & UX Designer",
    paragraphs: [
      "I'm a co-founder of ChronoKairo, a technology startup, and also work as an independent full-stack developer and UX designer. I build modern, high-quality interfaces with a strong focus on performance, purposeful animation, and responsive design.",
      "I'm passionate about crafting intuitive, engaging digital experiences. I continuously expand my skills, including AI automation, to work more efficiently and deliver higher-quality results on every project.",
    ],
    followMe: "Follow me",
    location: "Brazil",
  },

  experience: {
    eyebrow: "Professional Journey",
    title: "Experience",
    current: "Current",
    selectCompany: "Select a company",
    visitSite: "Visit website",
  },

  projects: {
    eyebrow: "Portfolio",
    title: "Projects",
    subtitle: "A selection of recent projects across design and development.",
    viewProject: "View project",
    viewCode: "View code",
    allRepos: "View my GitHub repositories",
    empty: "New projects coming soon.",
    filterAll: "All",
    categories: {
      web: "Web",
      design: "Design",
      app: "App",
      system: "Systems",
      automation: "Automation",
      branding: "Branding",
    },
  },

  services: {
    eyebrow: "What I do",
    title: "Services",
    subtitle: "From concept to launch, with careful attention to every detail.",
  },

  skills: {
    eyebrow: "Capabilities",
    title: "What I build",
    subtitle: "Custom solutions, from business websites to AI-powered automation.",
    hint: "Hover over or tap a card to learn more.",
    defaultDescription: "Select a capability to view details.",
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's build something together",
    subtitle:
      "Have a project in mind or an idea you'd like to bring to life? Get in touch—I'd love to hear about it.",
    cta: "Message me on WhatsApp",
  },

  footer: {
    tagline: "Thoughtful design and clean code for digital experiences that delight.",
    rights: "All rights reserved.",
    builtWith: "Built with Next.js and fueled by coffee.",
    sections: "Sections",
    social: "Social",
  },
};
