import type { pt } from "./pt";

/**
 * UI strings in English.
 * Typed as `typeof pt` so TypeScript guarantees it has exactly the same keys.
 */
export const en: typeof pt = {
  meta: {
    title: "Riad Makarem — Full Stack Developer & UX Designer",
    description:
      "Full Stack Developer and UX Designer. I build modern, fast and accessible interfaces, blending design and code to elevate your product.",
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
    titleHighlight: "unique digital",
    titleTail: "experiences",
    subtitle:
      "A blend of design, front-end development and product thinking to make your business stand out.",
    ctaPrimary: "Let's talk",
    ctaSecondary: "View projects",
    scroll: "Scroll to explore",
  },

  about: {
    eyebrow: "Who I am",
    title: "Riad Makarem",
    role: "Full Stack Developer & UX Designer",
    paragraphs: [
      "I'm the co-founder of ChronoKairo, a tech startup, and I work as a freelance Full Stack Developer and UX Designer. I build modern, high-quality interfaces with a focus on performance, animation and responsiveness.",
      "I'm passionate about crafting digital experiences that delight users. I'm always learning — including AI automation — to save time and deliver more quality on every project.",
    ],
    followMe: "Follow me",
    location: "Brazil",
  },

  experience: {
    eyebrow: "Journey",
    title: "Experience",
    current: "Current",
    selectCompany: "Select a company",
    visitSite: "Visit site",
  },

  projects: {
    eyebrow: "Portfolio",
    title: "Projects",
    subtitle: "A selection of recent work in design and development.",
    viewProject: "View project",
    viewCode: "View code",
    allRepos: "GitHub repositories",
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
    subtitle: "From concept to final product, with care for every detail.",
  },

  skills: {
    eyebrow: "Capabilities",
    title: "What I build",
    subtitle: "Tailored solutions, from institutional websites to AI automation.",
    hint: "Hover (or tap) a card to read more.",
    defaultDescription: "Select a capability to see the details.",
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's build something together",
    subtitle:
      "Got a project in mind or an idea to bring to life? Reach out — I'd love to hear about it.",
    cta: "Message on WhatsApp",
  },

  footer: {
    tagline: "Design and code for experiences that delight.",
    rights: "All rights reserved.",
    builtWith: "Built with Next.js and lots of coffee.",
    sections: "Sections",
    social: "Social",
  },
};
