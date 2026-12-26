import { AppContent } from '../types';
import { Language } from '../i18n';
import { ar } from './ar';
import { PROFILE_IMAGE_URL, GAZTRACK_IMAGE_URL, contactInfoBase } from './shared';

export const content: Record<Language, AppContent> = {
  en: {
    personalInfo: {
      name: "Ahmed Znouda",
      title: "AI Automation & Full-Stack Developer",
      about: "With 9 years of IT experience, I specialize in building scalable software and intelligent automation systems. My expertise spans full-stack development (Flutter, MERN) and AI-driven automation using n8n and LLMs — enabling businesses to replace manual processes with smart, data-driven workflows. I don't just build apps; I architect systems that think.",
      heroImage: PROFILE_IMAGE_URL,
    },
    contactInfo: {
      ...contactInfoBase,
      address: "Tunis, Tunisia",
    },
    experiences: [
      {
        id: 1,
        role: "Flutter Developer",
        company: "Freelance / Personal Project",
        location: "Remote, Tunisia",
        period: "Aug 2024 - Present",
        description: [
          "Designed and developed 'Gaztrack Pro', a comprehensive cross-platform application (Web & Mobile) for managing gas bottle distribution.",
          "Implemented real-time tracking features and inventory management.",
          "Utilized Dart and Flutter ecosystem for a seamless UI/UX."
        ],
        isCurrent: true
      },
      {
        id: 2,
        role: "Freelancer Developer",
        company: "Self-Employed",
        location: "Remote Work, Tunisia",
        period: "Sep 2020 - Present",
        description: [
          "Develop web and desktop applications using PCSoft WinDev and WebDev platforms.",
          "Provide custom software solutions for small to medium businesses.",
          "Maintain and upgrade legacy systems for clients."
        ],
        isCurrent: true
      },
      {
        id: 3,
        role: "Developer and Technical Assistant",
        company: "Business News Consulting",
        location: "Hammam-Lif, Tunisia",
        period: "Sep 2018 - June 2022",
        description: [
          "Developed and implemented 'Balance Management' application for the company 'BONNA Tunisia'.",
          "Managed and maintained company applications including Payroll, Accounting, and Commercial Management (GestComprod, Immo).",
          "Provided hardware and software maintenance for internal infrastructure."
        ]
      },
      {
        id: 4,
        role: "Technical Back Office",
        company: "YM Call Center",
        location: "Tunis, Tunisia",
        period: "Nov 2016 - Jun 2018",
        description: [
          "Responsible for software deployment, installation, and configuration.",
          "Handled incident analysis and follow-up requiring advanced technical expertise.",
          "Ensured operational continuity for call center agents."
        ]
      },
      {
        id: 5,
        role: "Freelancer",
        company: "Remote",
        location: "Tunisia",
        period: "Feb 2016 - Jun 2018",
        description: [
          "Provided freelance services for document handling (Word, PowerPoint) and simple modeling.",
          "Member of a freelance development team working on various web and mobile specifications."
        ]
      },
      {
        id: 6,
        role: "Help Desk Analyst",
        company: "Ivocall Center",
        location: "Hammam-Lif, Tunisia",
        period: "Feb 2016 - Nov 2016",
        description: [
          "Remote intervention using Citrix/TeamViewer.",
          "Outlook configuration and troubleshooting.",
          "Active Directory account management and creation."
        ]
      }
    ],
    education: [
      {
        id: 1,
        degree: "Full Stack JS Developer (MERN)",
        institution: "GoMyCode",
        location: "Tunis, Tunisia",
        period: "Jan 2021 - Jun 2021",
        details: "Obtained Full Stack JS Developer Certification."
      },
      {
        id: 2,
        degree: "Master's Degree in Pervasive Systems",
        institution: "FST (Faculty of Sciences of Tunis)",
        location: "Tunis, Tunisia",
        period: "Sept 2013 - Oct 2015",
        details: "Completed 1st year, interrupted in 2nd year."
      },
      {
        id: 3,
        degree: "Computer Sciences Licence",
        institution: "FST (Faculty of Sciences of Tunis)",
        location: "Tunis, Tunisia",
        period: "Sep 2010 - Jun 2013",
        details: "Obtained the Licence in Computer Sciences."
      },
      {
        id: 4,
        degree: "English B1 Certification",
        institution: "AMIDEAST",
        location: "Tunis, Tunisia",
        period: "Mar 2013 - Jun 2013",
        details: "Level 5 (B1) Certification."
      },
      {
        id: 5,
        degree: "Bachelor's Degree",
        institution: "Secondary School",
        location: "Tunisia",
        period: "Sep 2009 - Jun 2010",
        details: "Computer Sciences major."
      }
    ],
    // Most recent first (issuedOn, checked by tests/site-integrity.test.mjs)
    certifications: [
      {
        id: 9,
        title: "Python for Data Science & AI: Hands-On Development",
        issuer: "IBM",
        platform: "Coursera",
        date: "Dec 2026",
        issuedOn: "2026-12-24",
        image: "/certifications/python-data-science-ai.jpg",
        url: "https://coursera.org/verify/BWUP2IXT6TDY",
        description: "Python for data work: core syntax, data structures, functions and objects, analysis with Pandas and NumPy, and collecting web data through APIs and web scraping."
      },
      {
        id: 2,
        title: "Claude Code in Action",
        issuer: "Anthropic",
        platform: "Claude Academy",
        date: "Dec 2026",
        issuedOn: "2026-12-14",
        image: "/certifications/claude-code-in-action.jpg",
        url: "https://academy.claude.com/verify/c59645c0e20b5114063aec0bd816bbd5",
        description: "Using Claude Code on real development work: permission modes, hooks that enforce project rules, GitHub automation, and checking the results."
      },
      {
        id: 3,
        title: "AI Python for Beginners",
        issuer: "DeepLearning.AI",
        platform: "Coursera",
        date: "Dec 2026",
        issuedOn: "2026-12-01",
        image: "/certifications/ai-python-for-beginners.jpg",
        url: "https://coursera.org/verify/BIVQPHZPU1FI",
        description: "Taught by Andrew Ng: automating tasks in Python, working with your own data and documents, and calling APIs and AI models from code."
      },
      {
        id: 4,
        title: "Crash Course on Python",
        issuer: "Google",
        platform: "Coursera",
        date: "Nov 2026",
        issuedOn: "2026-11-19",
        image: "/certifications/crash-course-on-python.jpg",
        url: "https://coursera.org/verify/CIP3II3XSMVS",
        description: "Python for automation: functions, loops, strings, lists, dictionaries and objects. First course of Google's IT Automation with Python program."
      },
      {
        id: 1,
        title: "Google AI Essentials",
        issuer: "Google",
        platform: "Coursera",
        date: "Nov 2026",
        issuedOn: "2026-11-17",
        image: "/certifications/google-ai-essentials.jpg",
        url: "https://coursera.org/verify/specialization/UUPSUOFW6NZE",
        description: "Five-course Google program: generative AI basics, productivity with AI tools, prompt writing, and responsible use of AI."
      },
      {
        id: 7,
        title: "AI Capabilities and Limitations",
        issuer: "Anthropic",
        platform: "Claude Academy",
        date: "Oct 2026",
        issuedOn: "2026-10-27",
        image: "/certifications/ai-capabilities-limitations.jpg",
        url: "https://academy.claude.com/verify/f5bc04a13694a4cab1ac3ddf9ea5bd76",
        description: "How generative AI models behave and why: what they do reliably, where they go wrong, and how to correct an unexpected answer."
      },
      {
        id: 6,
        title: "AI Fluency: Framework and Foundations",
        issuer: "Anthropic",
        platform: "Claude Academy",
        date: "Oct 2026",
        issuedOn: "2026-10-21",
        image: "/certifications/ai-fluency.jpg",
        url: "https://academy.claude.com/verify/23432fe5f92b710412c6ecc4b52385a2",
        description: "A method for working well with AI: what to delegate, how to describe the need, how to judge the answers, and how to stay accountable for the result."
      },
      {
        id: 5,
        title: "Vibe Coding with Claude Code",
        issuer: "Scrimba",
        platform: "Coursera",
        date: "Oct 2026",
        issuedOn: "2026-10-15",
        image: "/certifications/vibe-coding-claude-code.jpg",
        url: "https://coursera.org/verify/D1B7ETNZGMEB",
        description: "Building AI-assisted development workflows with hooks, slash commands and agents, and connecting Claude Code to other systems through MCP."
      },
      {
        id: 8,
        title: "Understanding Machine Learning",
        issuer: "DataCamp",
        platform: "DataCamp",
        date: "Apr 2026",
        issuedOn: "2026-04-29",
        image: "/certifications/understanding-machine-learning.jpg",
        description: "The concepts behind machine learning: what it is, the main types of models, an introduction to deep learning, and its limits."
      }
    ],
    skillCategories: [
      {
        name: "AI & Automation",
        skills: [
          { name: "n8n", level: 85 },
          { name: "Python for AI", level: 75 },
          { name: "LLM Orchestration", level: 80 },
          { name: "Automated Triage Systems", level: 82 },
          { name: "Prompt Engineering", level: 88 }
        ]
      },
      {
        name: "Development Stack",
        skills: [
          { name: "ReactJS", level: 85 },
          { name: "NodeJS", level: 80 },
          { name: "ExpressJS", level: 78 },
          { name: "MongoDB", level: 82 },
          { name: "TypeScript", level: 80 },
          { name: "Flutter", level: 90 },
          { name: "Dart", level: 88 },
          { name: "Tailwind CSS", level: 85 }
        ]
      },
      {
        name: "Legacy & Desktop",
        skills: [
          { name: "WinDev", level: 95 },
          { name: "WebDev", level: 90 },
          { name: "C# (Basic)", level: 40 },
          { name: "Java (Basic)", level: 40 }
        ]
      },
      {
        name: "Database",
        skills: [
          { name: "SQL Server", level: 85 },
          { name: "MySQL", level: 80 },
          { name: "PostgreSQL", level: 75 },
          { name: "MongoDB", level: 82 },
          { name: "Firebase", level: 82 }
        ]
      },
      {
        name: "IT Support & Tools",
        skills: [
          { name: "Active Directory", level: 80 },
          { name: "Citrix", level: 75 },
          { name: "TeamViewer", level: 85 },
          { name: "Windows Server", level: 78 },
          { name: "Office Suite", level: 90 }
        ]
      },
      {
        name: "Languages",
        skills: [
          { name: "Arabic (Native)", level: 100 },
          { name: "French (Fluent)", level: 90 },
          { name: "English (B1 - Good)", level: 65 }
        ]
      }
    ],
    projects: [
      {
        id: 1,
        title: "Gaztrack Pro",
        description: "A logistics transformation platform that digitizes gas distribution operations, eliminating manual errors and optimizing supply chains. Replaces paper-based tracking with real-time digital workflows — from driver mobile sales capture to executive-level inventory dashboards.",
        techStack: ["Flutter", "Dart", "Firebase", "Google Maps API"],
        type: "Mobile & Web",
        types: ["Mobile", "Web"],
        image: GAZTRACK_IMAGE_URL
      },
      {
        id: 2,
        title: "Balance Management System",
        description: "An industrial application developed for BONNA Tunisia to manage weighing scales and integration with the central ERP system.",
        techStack: ["WinDev", "SQL Server", "Serial Port Comm"],
        type: "Desktop"
      },
      {
        id: 3,
        title: "Mind Screen",
        description: "An AI-driven mental health screening tool leveraging PHQ-9 and GAD-7 clinical protocols to deliver automated initial triage and intelligent medical guidance. An AI voice assistant conducts structured assessments, interprets results, and routes users to appropriate care pathways.",
        techStack: ["Flutter", "Dart", "Firebase", "AI Voice", "LLM Orchestration"],
        type: "Mobile",
        types: ["Mobile"],
        image: "/mindscreen/logo.png",
        sourceUrl: "https://github.com/Aomine3500/mind_suite",
        websiteUrl: "https://mind-screen.com/",
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.mindscreen.app"
      }
    ],
    ui: {
      nav: [
        { name: 'About', href: '#about', id: 'about' },
        { name: 'Experience', href: '#experience', id: 'experience' },
        { name: 'Skills', href: '#skills', id: 'skills' },
        { name: 'Projects', href: '#projects', id: 'projects' },
        { name: 'Education', href: '#education', id: 'education' },
        { name: 'Contact', href: '#contact', id: 'contact' },
      ],
      common: {
        pageTitle: "Ahmed Znouda - Software Developer",
        home: "Home",
        hireMe: "Hire Me",
        toggleTheme: "Toggle theme",
        toggleMenu: "Toggle menu",
        backToTop: "Back to top",
        aiAutomation: "AI Automation",
        privacy: "Privacy",
        changeLanguage: "Change language",
      },
      hero: {
        greeting: "Hi, I'm",
        headline: "Scalable Software & Intelligent Automation for the Modern Enterprise.",
        contactBtn: "Book Your Free Solution Audit",
        downloadBtn: "Download CV",
        cvMenuTitle: "Choose a language",
        scroll: "Scroll",
        roles: ["AI Automation Expert", "Flutter Developer", "MERN Stack Expert", "Software Engineer"]
      },
      about: {
        title: "About Me",
        ctaBtn: "Hire Me",
        stats: { years: "Years Experience", projects: "Projects Completed", technologies: "Technologies", dedication: "Dedication" },
        cards: {
          frontend: { title: "Frontend", desc: "ReactJS, Flutter, TypeScript" },
          backend: { title: "Backend", desc: "NodeJS, MongoDB, SQL" },
          legacy: { title: "Legacy", desc: "WinDev, Desktop Apps" },
          ai: { title: "AI & Automation", desc: "n8n, LLMs, Intelligent Workflows" },
        }
      },
      experience: {
        title: "Work Experience",
        subtitle: "My professional journey and career milestones",
        currentBadge: "Current"
      },
      skills: {
        title: "My Skills",
        subtitle: "Technologies and tools I work with",
        searchPlaceholder: "Search a skill (e.g., React, SQL)...",
        noResults: "No skills found matching your search."
      },
      projects: {
        title: "My Portfolio",
        subtitle: "Highlights from my development portfolio",
        sourceBtn: "Source",
        demoBtn: "Demo",
        websiteBtn: "Website",
        scaleLabel: "Scale",
        filters: {
          all: "All Projects",
          mobile: "Mobile",
          web: "Web",
          desktop: "Desktop"
        }
      },
      education: {
        title: "Education & Certifications",
        subtitle: "Academic background and professional development",
        badge: "Academic Path",
        certsTitle: "AI & Python Certifications",
        certsSubtitle: "Recent courses that keep my AI and Python skills current. Select a certificate to enlarge it.",
        verifyBtn: "Verify the certificate",
        certsPrev: "Previous certificates",
        certsNext: "Next certificates",
        certsClose: "Close"
      },
      contact: {
        title: "Contact Me",
        subtitle: "Ready to transform your business with scalable software and intelligent automation? Book a free 30-minute Solution Audit — we'll identify high-impact automation opportunities and map out a roadmap for your enterprise.",
        phoneLabel: "Phone",
        emailLabel: "Email",
        locationLabel: "Location",
        formTitle: "Send a Message",
        nameLabel: "Name",
        emailInputLabel: "Email",
        messageLabel: "Message",
        sendBtn: "Send Message",
        sendingBtn: "Sending...",
        sentBtn: "Message Sent!",
        errorBtn: "Error",
        socialTitle: "Social Connect",
        copy: "Copy",
        copied: "Copied!",
        namePlaceholder: "Your Name",
        emailPlaceholder: "name@example.com",
        messagePlaceholder: "Tell me about your project...",
        errors: {
          wait: "Please wait {s}s before sending another message.",
          nameTooLong: "Name is too long.",
          messageTooLong: "Message is too long. Please keep it under 2000 characters.",
          empty: "Message cannot be empty after sanitization.",
          config: "Email system configuration is missing.",
          sendFailed: "Failed to send. Please try again later.",
        },
        footer: "All rights reserved."
      },
      gaztrackPro: {
        backBtn: "Back to Portfolio",
        description: [
          "Gaztrack Pro is a logistics transformation platform that digitizes end-to-end gas distribution operations, eliminating the manual errors and opacity endemic to paper-based supply chains.",
          "The platform couples a mobile app for field drivers — enabling precise, real-time sales capture on the go — with a powerful web administration dashboard that gives operations managers full visibility over driver activities, inventory levels, and delivery performance.",
          "Built by **GDH Management and Consulting**, where I served as lead developer, Gaztrack Pro replaces fragmented manual workflows with a unified digital supply chain, reducing errors and delivering actionable business intelligence at every level of the organization."
        ],
        webDashboard: "Web Dashboard",
        mobileApp: "Mobile App",
        featuresTitle: "Key Features",
        features: [
          "Real-time sales & delivery tracking for field drivers",
          "Supply chain digitization — eliminates paper-based errors",
          "Executive dashboard with inventory & performance analytics",
          "Automated stock reconciliation and alert system"
        ],
        demoBtnLabel: "Request a Demo",
        demoMessage: "I would like to request a demo of the \"Gaztrack Pro\" application."
      },
      mindScreen: {
        backBtn: "Back to Portfolio",
        tagline: "AI-Driven Mental Health Triage — Where Clinical Science Meets Intelligent Automation.",
        description: [
          "Mind Screen is an AI-driven mental health screening tool that leverages PHQ-9 and GAD-7 clinical protocols to deliver automated initial triage and intelligent medical guidance — bringing enterprise-grade decision automation to mental healthcare.",
          "Instead of cold checkbox forms, users engage in a natural spoken dialogue with an LLM-orchestrated AI voice assistant. The system conducts structured assessments, interprets results against validated clinical thresholds, and automatically routes users to appropriate care pathways — all without human intervention in the triage loop."
        ],
        comingSoon: "Coming Soon",
        androidAvailable: "Available now",
        playStoreBtnLabel: "Get it on Google Play",
        inDevelopment: "In Development",
        highlightsTitle: "Why Mind Screen?",
        highlights: {
          voice: "Voice-first interface — speak naturally, the AI listens, adapts, and scores in real time.",
          ai: "LLM-orchestrated triage engine guided by PHQ-9, GAD-7, and other internationally validated clinical scales.",
          privacy: "All assessments are processed locally and confidentially — results never shared with third parties.",
          crossPlatform: "Cross-platform (Android, iOS, Web) — automated care pathway routing from day one."
        },
        assessmentsTitle: "Clinically Validated Assessments",
        assessments: {
          phq9: { domain: "Depression", desc: "Patient Health Questionnaire — the gold standard for automated depressive symptom scoring and initial triage." },
          gad7: { domain: "Anxiety", desc: "Generalized Anxiety Disorder scale — automated severity classification widely adopted across clinical settings." },
          loneliness: { scale: "UCLA", domain: "Loneliness", desc: "Evaluates perceived social connectedness and triggers automated support pathway recommendations." },
          burnout: { scale: "MBI", domain: "Burnout", desc: "Measures emotional and cognitive depletion — powers automated occupational health alerts." }
        },
        howItWorksTitle: "Automated Triage Flow",
        steps: [
          "User selects an assessment protocol (PHQ-9, GAD-7, etc.)",
          "AI voice assistant opens the session and conducts the interview",
          "LLM scores responses against clinical thresholds in real time",
          "System delivers an interpreted summary and routes to appropriate care"
        ],
        disclaimerTitle: "An Important Note",
        disclaimer: "Mind Screen is an automated screening and triage tool, not a clinical diagnostic service. When elevated risk is detected, the system automatically recommends consulting a qualified mental health professional.",
        demoBtnLabel: "Request a Demo",
        demoUnavailableHint: "Feature coming soon",
        websiteBtnLabel: "Visit the Website",
        websiteCardBadge: "Web — Online"
      }
    }
  },
  fr: {
    personalInfo: {
      name: "Ahmed Znouda",
      title: "Développeur IA & Full-Stack",
      about: "Avec 9 ans d'expérience IT, je me spécialise dans la création de logiciels scalables et de systèmes d'automatisation intelligents. Mon expertise couvre le développement full-stack (Flutter, MERN) et l'automatisation pilotée par l'IA via n8n et les LLMs — permettant aux entreprises de remplacer les processus manuels par des workflows intelligents orientés données. Je ne construis pas seulement des applications ; j'architectorise des systèmes qui pensent.",
      heroImage: PROFILE_IMAGE_URL,
    },
    contactInfo: {
      ...contactInfoBase,
      address: "Tunis-Tunisie",
    },
    experiences: [
      {
        id: 1,
        role: "Développeur Flutter",
        company: "Freelance / Projet Personnel",
        location: "Télétravail, Tunisie",
        period: "Août 2024 - Présent",
        description: [
          "Conception et développement de 'Gaztrack Pro', une application multiplateforme (Web & Mobile) pour la gestion de la distribution de bouteilles de gaz.",
          "Mise en œuvre de fonctionnalités de suivi en temps réel et de gestion des stocks.",
          "Utilisation de Dart et de l'écosystème Flutter pour une UI/UX fluide."
        ],
        isCurrent: true
      },
      {
        id: 2,
        role: "Développeur Freelance",
        company: "Indépendant",
        location: "Télétravail, Tunisie",
        period: "Sep 2020 - Présent",
        description: [
          "Développement d'applications web et desktop sur les plateformes PCSoft WinDev et WebDev.",
          "Fourniture de solutions logicielles sur mesure pour les petites et moyennes entreprises.",
          "Maintenance et mise à niveau des systèmes existants pour les clients."
        ],
        isCurrent: true
      },
      {
        id: 3,
        role: "Développeur et Assistant Technique",
        company: "Business News Consulting",
        location: "Hammam-Lif, Tunisie",
        period: "Sep 2018 - Juin 2022",
        description: [
          "Développement et mise en œuvre de l'application 'Gestion Balance' pour la société 'BONNA Tunisie'.",
          "Gestion et maintenance des applications de l'entreprise (Paie, Comptabilité, GestComprod, Immo).",
          "Maintenance matérielle et logicielle de l'infrastructure interne."
        ]
      },
      {
        id: 4,
        role: "Back Office Technique",
        company: "YM Call Center",
        location: "Tunis, Tunisie",
        period: "Nov 2016 - Juin 2018",
        description: [
          "Responsable du déploiement, de l'installation et de la configuration des logiciels.",
          "Traitement et suivi des incidents nécessitant une expertise technique avancée.",
          "Assurer la continuité opérationnelle pour les agents du centre d'appels."
        ]
      },
      {
        id: 5,
        role: "Freelance",
        company: "À distance",
        location: "Tunisie",
        period: "Fév 2016 - Juin 2018",
        description: [
          "Services freelance pour la gestion de documents (Word, PowerPoint) et la modélisation simple.",
          "Membre d'une équipe de développement freelance travaillant sur diverses spécifications web et mobiles."
        ]
      },
      {
        id: 6,
        role: "Analyste Help Desk",
        company: "Centre Ivocall",
        location: "Hammam-Lif, Tunisie",
        period: "Fév 2016 - Nov 2016",
        description: [
          "Intervention à distance via Citrix/TeamViewer.",
          "Configuration et dépannage Outlook.",
          "Gestion et création de comptes Active Directory."
        ]
      }
    ],
    education: [
      {
        id: 1,
        degree: "Développeur Full Stack JS (MERN)",
        institution: "GoMyCode",
        location: "Tunis, Tunisie",
        period: "Jan 2021 - Juin 2021",
        details: "Obtention de la certification Développeur Full Stack JS."
      },
      {
        id: 2,
        degree: "Master en Systèmes Pervasifs",
        institution: "FST (Faculté des Sciences de Tunis)",
        location: "Tunis, Tunisie",
        period: "Sept 2013 - Oct 2015",
        details: "1ère année complétée, interrompue en 2ème année."
      },
      {
        id: 3,
        degree: "Licence en Informatique",
        institution: "FST (Faculté des Sciences de Tunis)",
        location: "Tunis, Tunisie",
        period: "Sep 2010 - Juin 2013",
        details: "Obtention de la Licence en Informatique."
      },
      {
        id: 4,
        degree: "Certification Anglais B1",
        institution: "AMIDEAST",
        location: "Tunis, Tunisie",
        period: "Mar 2013 - Juin 2013",
        details: "Certification Niveau 5 (B1)."
      },
      {
        id: 5,
        degree: "Baccalauréat",
        institution: "Lycée Secondaire",
        location: "Tunisie",
        period: "Sep 2009 - Juin 2010",
        details: "Spécialité Sciences de l'Informatique."
      }
    ],
    // Most recent first (issuedOn, checked by tests/site-integrity.test.mjs)
    certifications: [
      {
        id: 9,
        title: "Python for Data Science & AI: Hands-On Development",
        issuer: "IBM",
        platform: "Coursera",
        date: "Déc. 2026",
        issuedOn: "2026-12-24",
        image: "/certifications/python-data-science-ai.jpg",
        url: "https://coursera.org/verify/BWUP2IXT6TDY",
        description: "Python appliqué aux données : syntaxe, structures de données, fonctions et objets, analyse avec Pandas et NumPy, et collecte de données web par API et web scraping."
      },
      {
        id: 2,
        title: "Claude Code in Action",
        issuer: "Anthropic",
        platform: "Claude Academy",
        date: "Déc. 2026",
        issuedOn: "2026-12-14",
        image: "/certifications/claude-code-in-action.jpg",
        url: "https://academy.claude.com/verify/c59645c0e20b5114063aec0bd816bbd5",
        description: "Utiliser Claude Code sur de vrais développements : modes d'autorisation, hooks qui font respecter les règles du projet, automatisation GitHub et vérification des résultats."
      },
      {
        id: 3,
        title: "AI Python for Beginners",
        issuer: "DeepLearning.AI",
        platform: "Coursera",
        date: "Déc. 2026",
        issuedOn: "2026-12-01",
        image: "/certifications/ai-python-for-beginners.jpg",
        url: "https://coursera.org/verify/BIVQPHZPU1FI",
        description: "Cours d'Andrew Ng : automatiser des tâches en Python, exploiter ses propres données et documents, et appeler des API et des modèles d'IA depuis le code."
      },
      {
        id: 4,
        title: "Crash Course on Python",
        issuer: "Google",
        platform: "Coursera",
        date: "Nov. 2026",
        issuedOn: "2026-11-19",
        image: "/certifications/crash-course-on-python.jpg",
        url: "https://coursera.org/verify/CIP3II3XSMVS",
        description: "Python pour l'automatisation : fonctions, boucles, chaînes, listes, dictionnaires et objets. Premier cours du programme Google IT Automation with Python."
      },
      {
        id: 1,
        title: "Google AI Essentials",
        issuer: "Google",
        platform: "Coursera",
        date: "Nov. 2026",
        issuedOn: "2026-11-17",
        image: "/certifications/google-ai-essentials.jpg",
        url: "https://coursera.org/verify/specialization/UUPSUOFW6NZE",
        description: "Programme Google en cinq cours : bases de l'IA générative, productivité avec les outils d'IA, rédaction de prompts et usage responsable de l'IA."
      },
      {
        id: 7,
        title: "AI Capabilities and Limitations",
        issuer: "Anthropic",
        platform: "Claude Academy",
        date: "Oct. 2026",
        issuedOn: "2026-10-27",
        image: "/certifications/ai-capabilities-limitations.jpg",
        url: "https://academy.claude.com/verify/f5bc04a13694a4cab1ac3ddf9ea5bd76",
        description: "Comment se comportent les modèles d'IA générative et pourquoi : ce qu'ils font de façon fiable, où ils se trompent et comment corriger une réponse inattendue."
      },
      {
        id: 6,
        title: "AI Fluency: Framework and Foundations",
        issuer: "Anthropic",
        platform: "Claude Academy",
        date: "Oct. 2026",
        issuedOn: "2026-10-21",
        image: "/certifications/ai-fluency.jpg",
        url: "https://academy.claude.com/verify/23432fe5f92b710412c6ecc4b52385a2",
        description: "Une méthode pour bien travailler avec l'IA : quoi déléguer, comment décrire le besoin, comment évaluer les réponses et rester responsable du résultat."
      },
      {
        id: 5,
        title: "Vibe Coding with Claude Code",
        issuer: "Scrimba",
        platform: "Coursera",
        date: "Oct. 2026",
        issuedOn: "2026-10-15",
        image: "/certifications/vibe-coding-claude-code.jpg",
        url: "https://coursera.org/verify/D1B7ETNZGMEB",
        description: "Construire des workflows de développement assistés par l'IA avec hooks, commandes et agents, et relier Claude Code à d'autres systèmes via MCP."
      },
      {
        id: 8,
        title: "Understanding Machine Learning",
        issuer: "DataCamp",
        platform: "DataCamp",
        date: "Avr. 2026",
        issuedOn: "2026-04-29",
        image: "/certifications/understanding-machine-learning.jpg",
        description: "Les concepts du machine learning : définition, principaux types de modèles, introduction au deep learning et limites."
      }
    ],
    skillCategories: [
      {
        name: "IA & Automatisation",
        skills: [
          { name: "n8n", level: 85 },
          { name: "Python pour l'IA", level: 75 },
          { name: "Orchestration LLM", level: 80 },
          { name: "Systèmes de Triage Automatisé", level: 82 },
          { name: "Prompt Engineering", level: 88 }
        ]
      },
      {
        name: "Stack de Développement",
        skills: [
          { name: "ReactJS", level: 85 },
          { name: "NodeJS", level: 80 },
          { name: "ExpressJS", level: 78 },
          { name: "MongoDB", level: 82 },
          { name: "TypeScript", level: 80 },
          { name: "Flutter", level: 90 },
          { name: "Dart", level: 88 },
          { name: "Tailwind CSS", level: 85 }
        ]
      },
      {
        name: "Legacy & Desktop",
        skills: [
          { name: "WinDev", level: 95 },
          { name: "WebDev", level: 90 },
          { name: "C# (Basique)", level: 40 },
          { name: "Java (Basique)", level: 40 }
        ]
      },
      {
        name: "Base de Données",
        skills: [
          { name: "SQL Server", level: 85 },
          { name: "MySQL", level: 80 },
          { name: "PostgreSQL", level: 75 },
          { name: "MongoDB", level: 82 },
          { name: "Firebase", level: 82 }
        ]
      },
      {
        name: "Support IT & Outils",
        skills: [
          { name: "Active Directory", level: 80 },
          { name: "Citrix", level: 75 },
          { name: "TeamViewer", level: 85 },
          { name: "Windows Server", level: 78 },
          { name: "Suite Office", level: 90 }
        ]
      },
      {
        name: "Langues",
        skills: [
          { name: "Arabe (Natif)", level: 100 },
          { name: "Français (Courant)", level: 90 },
          { name: "Anglais (B1 - Bon)", level: 65 }
        ]
      }
    ],
    projects: [
      {
        id: 1,
        title: "Gaztrack Pro",
        description: "Une plateforme de transformation logistique qui digitalise les opérations de distribution de gaz, éliminant les erreurs manuelles et optimisant les chaînes d'approvisionnement. Remplace le suivi papier par des workflows numériques en temps réel — de la capture mobile des ventes chauffeurs aux tableaux de bord exécutifs.",
        techStack: ["Flutter", "Dart", "Firebase", "API Google Maps"],
        type: "Mobile & Web",
        types: ["Mobile", "Web"],
        image: GAZTRACK_IMAGE_URL
      },
      {
        id: 2,
        title: "Système de Gestion de Balance",
        description: "Une application industrielle développée pour BONNA Tunisia afin de gérer les ponts-bascules et l'intégration avec le système ERP central.",
        techStack: ["WinDev", "SQL Server", "Comm Port Série"],
        type: "Desktop"
      },
      {
        id: 3,
        title: "Mind Screen",
        description: "Un outil de dépistage en santé mentale piloté par l'IA, utilisant les protocoles cliniques PHQ-9 et GAD-7 pour fournir un triage initial automatisé et une orientation médicale intelligente. Un assistant vocal IA conduit les évaluations structurées et oriente les utilisateurs vers les parcours de soins appropriés.",
        techStack: ["Flutter", "Dart", "Firebase", "IA Vocale", "Orchestration LLM"],
        type: "Mobile",
        types: ["Mobile"],
        image: "/mindscreen/logo.png",
        sourceUrl: "https://github.com/Aomine3500/mind_suite",
        websiteUrl: "https://mind-screen.com/",
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.mindscreen.app"
      }
    ],
    ui: {
      nav: [
        { name: 'À propos', href: '#about', id: 'about' },
        { name: 'Expérience', href: '#experience', id: 'experience' },
        { name: 'Compétences', href: '#skills', id: 'skills' },
        { name: 'Projets', href: '#projects', id: 'projects' },
        { name: 'Éducation', href: '#education', id: 'education' },
        { name: 'Contact', href: '#contact', id: 'contact' },
      ],
      common: {
        pageTitle: "Ahmed Znouda - Développeur logiciel",
        home: "Accueil",
        hireMe: "Me contacter",
        toggleTheme: "Changer de thème",
        toggleMenu: "Ouvrir ou fermer le menu",
        backToTop: "Retour en haut",
        aiAutomation: "Automatisation IA",
        privacy: "Confidentialité",
        changeLanguage: "Changer de langue",
      },
      hero: {
        greeting: "Je suis",
        headline: "Logiciels Scalables & Automatisation Intelligente pour l'Entreprise Moderne.",
        contactBtn: "Réserver Votre Audit Solution Gratuit",
        downloadBtn: "Télécharger CV",
        cvMenuTitle: "Choisissez la langue",
        scroll: "Défiler",
        roles: ["Expert en Automatisation IA", "Développeur Flutter", "Expert MERN Stack", "Ingénieur Logiciel"]
      },
      about: {
        title: "À propos de moi",
        ctaBtn: "Me contacter",
        stats: { years: "Ans d'expérience", projects: "Projets réalisés", technologies: "Technologies", dedication: "Engagement" },
        cards: {
          frontend: { title: "Frontend", desc: "ReactJS, Flutter, TypeScript" },
          backend: { title: "Backend", desc: "NodeJS, MongoDB, SQL" },
          legacy: { title: "Legacy", desc: "WinDev, App Desktop" },
          ai: { title: "IA & Automatisation", desc: "n8n, LLMs, Workflows Intelligents" },
        }
      },
      experience: {
        title: "Expérience Professionnelle",
        subtitle: "Mon parcours professionnel et mes étapes clés",
        currentBadge: "Actuel"
      },
      skills: {
        title: "Compétences Techniques",
        subtitle: "Technologies et outils que je maîtrise",
        searchPlaceholder: "Rechercher une compétence (ex: React, SQL)...",
        noResults: "Aucune compétence ne correspond à votre recherche."
      },
      projects: {
        title: "Projets Réalisés",
        subtitle: "Points forts de mon portfolio de développement",
        sourceBtn: "Code",
        demoBtn: "Démo",
        websiteBtn: "Site Web",
        scaleLabel: "Balance",
        filters: {
          all: "Tous",
          mobile: "Mobile",
          web: "Web",
          desktop: "Desktop"
        }
      },
      education: {
        title: "Éducation & Certifications",
        subtitle: "Parcours académique et développement professionnel",
        badge: "Parcours Académique",
        certsTitle: "Certifications IA & Python",
        certsSubtitle: "Des formations récentes pour garder mes compétences en IA et Python à jour. Cliquez sur un certificat pour l'agrandir.",
        verifyBtn: "Vérifier le certificat",
        certsPrev: "Certificats précédents",
        certsNext: "Certificats suivants",
        certsClose: "Fermer"
      },
      contact: {
        title: "Travaillons Ensemble",
        subtitle: "Prêt à transformer votre entreprise avec des logiciels scalables et une automatisation intelligente ? Réservez un Audit Solution gratuit de 30 minutes — nous identifierons ensemble les opportunités d'automatisation à fort impact et établirons une feuille de route pour votre entreprise.",
        phoneLabel: "Téléphone",
        emailLabel: "Email",
        locationLabel: "Localisation",
        formTitle: "Envoyer un message",
        nameLabel: "Nom",
        emailInputLabel: "Email",
        messageLabel: "Message",
        sendBtn: "Envoyer",
        sendingBtn: "Envoi...",
        sentBtn: "Envoyé !",
        errorBtn: "Erreur",
        socialTitle: "Réseaux sociaux",
        copy: "Copier",
        copied: "Copié !",
        namePlaceholder: "Votre nom",
        emailPlaceholder: "nom@exemple.com",
        messagePlaceholder: "Parlez-moi de votre projet...",
        errors: {
          wait: "Veuillez patienter {s} s avant d'envoyer un autre message.",
          nameTooLong: "Le nom est trop long.",
          messageTooLong: "Le message est trop long. Limitez-le à 2000 caractères.",
          empty: "Le message est vide une fois les liens et balises retirés.",
          config: "La configuration de l'envoi d'e-mails est manquante.",
          sendFailed: "L'envoi a échoué. Veuillez réessayer plus tard.",
        },
        footer: "Tous droits réservés."
      },
      gaztrackPro: {
        backBtn: "Retour au Portfolio",
        description: [
          "Gaztrack Pro est une plateforme de transformation logistique qui digitalise les opérations de distribution de gaz de bout en bout, éliminant les erreurs manuelles et l'opacité inhérentes aux chaînes d'approvisionnement basées sur le papier.",
          "La plateforme couple une application mobile pour les chauffeurs terrain — permettant une capture précise des ventes en temps réel — avec un puissant tableau de bord d'administration web offrant aux managers une visibilité totale sur les activités, les stocks et les performances.",
          "Développé par **GDH Management and Consulting**, dont j'étais le développeur principal, Gaztrack Pro remplace les workflows manuels fragmentés par une chaîne d'approvisionnement numérique unifiée, réduisant les erreurs et livrant une intelligence opérationnelle à chaque niveau de l'organisation."
        ],
        webDashboard: "Tableau de Bord Web",
        mobileApp: "Application Mobile",
        featuresTitle: "Fonctionnalités Clés",
        features: [
          "Suivi des ventes & livraisons en temps réel pour les chauffeurs terrain",
          "Digitalisation de la chaîne logistique — élimination des erreurs papier",
          "Tableau de bord exécutif avec analytics stocks & performances",
          "Réconciliation automatique des stocks et système d'alertes"
        ],
        demoBtnLabel: "Demander une Démo",
        demoMessage: "Je souhaite demander une démo de l'application \"Gaztrack Pro\"."
      },
      mindScreen: {
        backBtn: "Retour au Portfolio",
        tagline: "Triage en Santé Mentale Piloté par l'IA — La Science Clinique Rencontre l'Automatisation Intelligente.",
        description: [
          "Mind Screen est un outil de dépistage en santé mentale piloté par l'IA qui s'appuie sur les protocoles cliniques PHQ-9 et GAD-7 pour fournir un triage initial automatisé et une orientation médicale intelligente — apportant l'automatisation des décisions de niveau entreprise au domaine de la santé mentale.",
          "Au lieu de formulaires impersonnels, l'utilisateur engage un dialogue naturel avec un assistant vocal IA orchestré par LLM. Le système conduit des évaluations structurées, interprète les résultats par rapport aux seuils cliniques validés, et oriente automatiquement les utilisateurs vers les parcours de soins appropriés — sans intervention humaine dans la boucle de triage."
        ],
        comingSoon: "Bientôt disponible",
        androidAvailable: "Disponible",
        playStoreBtnLabel: "Disponible sur Google Play",
        inDevelopment: "En développement",
        highlightsTitle: "Pourquoi Mind Screen ?",
        highlights: {
          voice: "Interface vocale — parlez naturellement, l'IA écoute, s'adapte et score en temps réel.",
          ai: "Moteur de triage orchestré par LLM, guidé par PHQ-9, GAD-7 et d'autres échelles cliniques validées.",
          privacy: "Toutes les évaluations sont traitées localement et confidentiellement — résultats jamais partagés.",
          crossPlatform: "Multiplateforme (Android, iOS, Web) — orientation automatique vers les parcours de soins dès le départ."
        },
        assessmentsTitle: "Évaluations Validées Cliniquement",
        assessments: {
          phq9: { domain: "Dépression", desc: "Patient Health Questionnaire — la référence pour le scoring automatisé des symptômes dépressifs et le triage initial." },
          gad7: { domain: "Anxiété", desc: "Échelle des troubles anxieux généralisés — classification automatisée de la sévérité adoptée en milieu clinique." },
          loneliness: { scale: "UCLA", domain: "Solitude", desc: "Évalue le sentiment de connexion sociale et déclenche des recommandations automatisées de parcours de soutien." },
          burnout: { scale: "MBI", domain: "Burnout", desc: "Mesure l'épuisement émotionnel et cognitif — alimente des alertes automatisées de santé au travail." }
        },
        howItWorksTitle: "Flux de Triage Automatisé",
        steps: [
          "L'utilisateur sélectionne un protocole d'évaluation (PHQ-9, GAD-7, etc.)",
          "L'assistant vocal IA ouvre la session et conduit l'entretien",
          "Le LLM score les réponses par rapport aux seuils cliniques en temps réel",
          "Le système délivre un résumé interprété et oriente vers les soins appropriés"
        ],
        disclaimerTitle: "Note Importante",
        disclaimer: "Mind Screen est un outil de dépistage et de triage automatisé, pas un service de diagnostic clinique. Lorsqu'un risque élevé est détecté, le système recommande automatiquement de consulter un professionnel de santé mentale qualifié.",
        demoBtnLabel: "Demander une Démo",
        demoUnavailableHint: "Fonctionnalité bientôt disponible",
        websiteBtnLabel: "Visiter le Site Web",
        websiteCardBadge: "Web — En ligne"
      }
    }
  },
  ar
};
