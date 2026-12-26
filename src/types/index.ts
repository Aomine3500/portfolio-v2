import { LucideIcon } from "lucide-react";

export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  isCurrent?: boolean;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  platform: string;
  date: string;
  /** Exact issue date (YYYY-MM-DD) from the certificate; lists are ordered by it, most recent first */
  issuedOn: string;
  /** Full-size image; a "-thumb" version sits next to it in /public */
  image: string;
  description: string;
  /** Public verification page, when the issuer provides one */
  url?: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  image?: string;
  demoUrl?: string;
  sourceUrl?: string;
  websiteUrl?: string;
  playStoreUrl?: string;
  type: 'Mobile' | 'Web' | 'Desktop' | 'Mobile & Web';
  types?: string[];
}

export interface ContactInfo {
  phone: string[];
  email: string[];
  address: string;
  linkedin?: string;
  github?: string;
  facebook?: string;
  twitter?: string;
  threads?: string;
}

export interface UIContent {
  nav: { name: string; href: string; id: string }[];
  common: {
    pageTitle: string;
    home: string;
    hireMe: string;
    toggleTheme: string;
    toggleMenu: string;
    backToTop: string;
    aiAutomation: string;
    privacy: string;
    changeLanguage: string;
  };
  hero: {
    greeting: string;
    headline: string;
    contactBtn: string;
    downloadBtn: string;
    cvMenuTitle: string;
    scroll: string;
    roles: string[];
  };
  about: {
    title: string;
    ctaBtn: string;
    stats: { years: string; projects: string; technologies: string; dedication: string };
    cards: {
      frontend: { title: string; desc: string };
      backend: { title: string; desc: string };
      legacy: { title: string; desc: string };
      ai: { title: string; desc: string };
    }
  };
  experience: {
    title: string;
    subtitle: string;
    currentBadge: string;
  };
  skills: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    noResults: string;
  };
  projects: {
    title: string;
    subtitle: string;
    sourceBtn: string;
    demoBtn: string;
    websiteBtn: string;
    /** First step of the "scale -> app -> ERP" thumbnail */
    scaleLabel: string;
    filters: {
      all: string;
      mobile: string;
      web: string;
      desktop: string;
    }
  };
  education: {
    title: string;
    subtitle: string;
    badge: string;
    certsTitle: string;
    certsSubtitle: string;
    verifyBtn: string;
    certsPrev: string;
    certsNext: string;
    certsClose: string;
  };
  contact: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    emailLabel: string;
    locationLabel: string;
    formTitle: string;
    nameLabel: string;
    emailInputLabel: string;
    messageLabel: string;
    sendBtn: string;
    sendingBtn: string;
    sentBtn: string;
    errorBtn: string;
    socialTitle: string;
    copy: string;
    copied: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    errors: {
      /** {s} is replaced by the remaining seconds */
      wait: string;
      nameTooLong: string;
      messageTooLong: string;
      empty: string;
      config: string;
      sendFailed: string;
    };
    footer: string;
  };
  gaztrackPro: {
    backBtn: string;
    description: string[];
    webDashboard: string;
    mobileApp: string;
    featuresTitle: string;
    features: string[];
    demoBtnLabel: string;
    demoMessage: string;
  };
  mindScreen: {
    backBtn: string;
    tagline: string;
    description: string[];
    comingSoon: string;
    androidAvailable: string;
    playStoreBtnLabel: string;
    inDevelopment: string;
    highlightsTitle: string;
    highlights: {
      voice: string;
      ai: string;
      privacy: string;
      crossPlatform: string;
    };
    assessmentsTitle: string;
    assessments: {
      phq9: { domain: string; desc: string };
      gad7: { domain: string; desc: string };
      loneliness: { scale: string; domain: string; desc: string };
      burnout: { scale: string; domain: string; desc: string };
    };
    howItWorksTitle: string;
    steps: string[];
    disclaimerTitle: string;
    disclaimer: string;
    demoBtnLabel: string;
    demoUnavailableHint: string;
    websiteBtnLabel: string;
    websiteCardBadge: string;
  };
}

export interface AppContent {
  personalInfo: {
    name: string;
    title: string;
    about: string;
    heroImage: string;
  };
  contactInfo: ContactInfo;
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  skillCategories: SkillCategory[];
  projects: Project[];
  ui: UIContent;
}
