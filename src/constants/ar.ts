import { AppContent } from '../types';
import { PROFILE_IMAGE_URL, GAZTRACK_IMAGE_URL, contactInfoBase } from './shared';

// \u200E (LRM) keeps the "#" of "C#" on the correct side in right-to-left text.
export const ar: AppContent = {
  personalInfo: {
    // Spelling used on the Coursera / IBM certificate
    name: "أحمد زنودة",
    title: "مطوّر Full-Stack ومتخصص في الأتمتة بالذكاء الاصطناعي",
    about: "بخبرة 9 سنوات في تقنية المعلومات، أتخصص في بناء برمجيات قابلة للتوسّع وأنظمة أتمتة ذكية. أجمع بين تطوير التطبيقات المتكاملة (Flutter وMERN) والأتمتة المعتمدة على الذكاء الاصطناعي باستخدام n8n والنماذج اللغوية الكبيرة (LLM)، لأساعد الشركات على استبدال الأعمال اليدوية بمسارات عمل ذكية مبنية على البيانات. لا أكتفي ببرمجة التطبيقات، بل أصمّم أنظمة تفكّر.",
    heroImage: PROFILE_IMAGE_URL,
  },
  contactInfo: {
    ...contactInfoBase,
    address: "تونس العاصمة، تونس",
  },
  experiences: [
    {
      id: 1,
      role: "مطوّر Flutter",
      company: "عمل حر / مشروع شخصي",
      location: "عن بُعد، تونس",
      period: "أغسطس 2024 - حتى الآن",
      description: [
        "تصميم وتطوير «Gaztrack Pro»، وهو تطبيق متكامل متعدد المنصات (ويب وجوال) لإدارة توزيع أسطوانات الغاز.",
        "تطوير خصائص التتبّع اللحظي وإدارة المخزون.",
        "الاعتماد على لغة Dart ومنظومة Flutter لتقديم واجهة وتجربة استخدام سلسة."
      ],
      isCurrent: true
    },
    {
      id: 2,
      role: "مطوّر مستقل",
      company: "عمل حر",
      location: "عن بُعد، تونس",
      period: "سبتمبر 2020 - حتى الآن",
      description: [
        "تطوير تطبيقات ويب وتطبيقات سطح مكتب باستخدام منصتي WinDev وWebDev من PCSoft.",
        "تقديم حلول برمجية مخصّصة للشركات الصغيرة والمتوسطة.",
        "صيانة الأنظمة القائمة لدى العملاء وتحديثها."
      ],
      isCurrent: true
    },
    {
      id: 3,
      role: "مطوّر ومساعد تقني",
      company: "Business News Consulting",
      location: "حمام الأنف، تونس",
      period: "سبتمبر 2018 - يونيو 2022",
      description: [
        "تطوير تطبيق «إدارة الموازين» لصالح شركة BONNA Tunisia وتشغيله لديها.",
        "إدارة تطبيقات الشركة وصيانتها: الرواتب والمحاسبة والإدارة التجارية (GestComprod وImmo).",
        "صيانة أجهزة البنية التحتية الداخلية وبرمجياتها."
      ]
    },
    {
      id: 4,
      role: "أخصائي دعم تقني (Back Office)",
      company: "YM Call Center",
      location: "تونس العاصمة، تونس",
      period: "نوفمبر 2016 - يونيو 2018",
      description: [
        "تولّي نشر البرمجيات وتثبيتها وإعدادها.",
        "تحليل الأعطال التي تتطلب خبرة تقنية متقدمة ومتابعتها حتى حلّها.",
        "ضمان استمرارية العمل لموظفي مركز الاتصال."
      ]
    },
    {
      id: 5,
      role: "مستقل (Freelancer)",
      company: "عن بُعد",
      location: "تونس",
      period: "فبراير 2016 - يونيو 2018",
      description: [
        "تقديم خدمات إعداد المستندات (Word وPowerPoint) والنمذجة البسيطة.",
        "عضو في فريق مطوّرين مستقلين عمل على مشاريع ويب وجوال بمتطلبات متنوعة."
      ]
    },
    {
      id: 6,
      role: "أخصائي مكتب المساعدة (Help Desk)",
      company: "Ivocall Center",
      location: "حمام الأنف، تونس",
      period: "فبراير 2016 - نوفمبر 2016",
      description: [
        "التدخّل عن بُعد لحل المشكلات عبر Citrix وTeamViewer.",
        "إعداد Outlook ومعالجة أعطاله.",
        "إنشاء حسابات Active Directory وإدارتها."
      ]
    }
  ],
  education: [
    {
      id: 1,
      degree: "مطوّر Full Stack JS (MERN)",
      institution: "GoMyCode",
      location: "تونس العاصمة، تونس",
      period: "يناير 2021 - يونيو 2021",
      details: "الحصول على شهادة مطوّر Full Stack JS."
    },
    {
      id: 2,
      degree: "ماجستير في الأنظمة المنتشرة (Pervasive Systems)",
      institution: "كلية العلوم بتونس (FST)",
      location: "تونس العاصمة، تونس",
      period: "سبتمبر 2013 - أكتوبر 2015",
      details: "إتمام السنة الأولى والتوقف خلال السنة الثانية."
    },
    {
      id: 3,
      degree: "الإجازة في علوم الحاسوب",
      institution: "كلية العلوم بتونس (FST)",
      location: "تونس العاصمة، تونس",
      period: "سبتمبر 2010 - يونيو 2013",
      details: "الحصول على الإجازة في علوم الحاسوب."
    },
    {
      id: 4,
      degree: "شهادة اللغة الإنجليزية B1",
      institution: "AMIDEAST",
      location: "تونس العاصمة، تونس",
      period: "مارس 2013 - يونيو 2013",
      details: "شهادة المستوى الخامس (B1)."
    },
    {
      id: 5,
      degree: "شهادة البكالوريا (الثانوية العامة)",
      institution: "المدرسة الثانوية",
      location: "تونس",
      period: "سبتمبر 2009 - يونيو 2010",
      details: "شعبة علوم الحاسوب."
    }
  ],
  // Most recent first (issuedOn, checked by tests/site-integrity.test.mjs)
  certifications: [
    {
      id: 9,
      title: "Python for Data Science & AI: Hands-On Development",
      issuer: "IBM",
      platform: "Coursera",
      date: "ديسمبر 2026",
      issuedOn: "2026-12-24",
      image: "/certifications/python-data-science-ai.jpg",
      url: "https://coursera.org/verify/BWUP2IXT6TDY",
      description: "تطبيق Python في العمل على البيانات: أساسيات اللغة وهياكل البيانات والدوال والكائنات، والتحليل باستخدام Pandas وNumPy، وجمع البيانات من الويب عبر واجهات API واستخراجها من الصفحات."
    },
    {
      id: 2,
      title: "Claude Code in Action",
      issuer: "Anthropic",
      platform: "Claude Academy",
      date: "ديسمبر 2026",
      issuedOn: "2026-12-14",
      image: "/certifications/claude-code-in-action.jpg",
      url: "https://academy.claude.com/verify/c59645c0e20b5114063aec0bd816bbd5",
      description: "استخدام Claude Code في مشاريع تطوير فعلية: أوضاع الصلاحيات، وخطّافات (hooks) تفرض قواعد المشروع، وأتمتة GitHub، والتحقق من النتائج."
    },
    {
      id: 3,
      title: "AI Python for Beginners",
      issuer: "DeepLearning.AI",
      platform: "Coursera",
      date: "ديسمبر 2026",
      issuedOn: "2026-12-01",
      image: "/certifications/ai-python-for-beginners.jpg",
      url: "https://coursera.org/verify/BIVQPHZPU1FI",
      description: "دورة يقدّمها Andrew Ng: أتمتة المهام بلغة Python، والعمل على بياناتك ومستنداتك الخاصة، واستدعاء واجهات API ونماذج الذكاء الاصطناعي من داخل الكود."
    },
    {
      id: 4,
      title: "Crash Course on Python",
      issuer: "Google",
      platform: "Coursera",
      date: "نوفمبر 2026",
      issuedOn: "2026-11-19",
      image: "/certifications/crash-course-on-python.jpg",
      url: "https://coursera.org/verify/CIP3II3XSMVS",
      description: "لغة Python لأغراض الأتمتة: الدوال والحلقات والنصوص والقوائم والقواميس والكائنات. وهي الدورة الأولى من برنامج Google IT Automation with Python."
    },
    {
      id: 1,
      title: "Google AI Essentials",
      issuer: "Google",
      platform: "Coursera",
      date: "نوفمبر 2026",
      issuedOn: "2026-11-17",
      image: "/certifications/google-ai-essentials.jpg",
      url: "https://coursera.org/verify/specialization/UUPSUOFW6NZE",
      description: "برنامج من Google يضم خمس دورات: أساسيات الذكاء الاصطناعي التوليدي، ورفع الإنتاجية بأدوات الذكاء الاصطناعي، وصياغة الأوامر (prompts)، والاستخدام المسؤول للذكاء الاصطناعي."
    },
    {
      id: 7,
      title: "AI Capabilities and Limitations",
      issuer: "Anthropic",
      platform: "Claude Academy",
      date: "أكتوبر 2026",
      issuedOn: "2026-10-27",
      image: "/certifications/ai-capabilities-limitations.jpg",
      url: "https://academy.claude.com/verify/f5bc04a13694a4cab1ac3ddf9ea5bd76",
      description: "كيف تتصرف نماذج الذكاء الاصطناعي التوليدي ولماذا: ما الذي تنجزه بموثوقية، وأين تخطئ، وكيف تُصحَّح الإجابة غير المتوقعة."
    },
    {
      id: 6,
      title: "AI Fluency: Framework and Foundations",
      issuer: "Anthropic",
      platform: "Claude Academy",
      date: "أكتوبر 2026",
      issuedOn: "2026-10-21",
      image: "/certifications/ai-fluency.jpg",
      url: "https://academy.claude.com/verify/23432fe5f92b710412c6ecc4b52385a2",
      description: "منهج للعمل الجيد مع الذكاء الاصطناعي: ما الذي يُفوَّض إليه، وكيف يُوصف المطلوب، وكيف تُقيَّم الإجابات، مع بقاء المسؤولية عن النتيجة على عاتق المستخدم."
    },
    {
      id: 5,
      title: "Vibe Coding with Claude Code",
      issuer: "Scrimba",
      platform: "Coursera",
      date: "أكتوبر 2026",
      issuedOn: "2026-10-15",
      image: "/certifications/vibe-coding-claude-code.jpg",
      url: "https://coursera.org/verify/D1B7ETNZGMEB",
      description: "بناء مسارات تطوير بمساعدة الذكاء الاصطناعي باستخدام الخطّافات (hooks) والأوامر والوكلاء، وربط Claude Code بأنظمة أخرى عبر MCP."
    },
    {
      id: 8,
      title: "Understanding Machine Learning",
      issuer: "DataCamp",
      platform: "DataCamp",
      date: "أبريل 2026",
      issuedOn: "2026-04-29",
      image: "/certifications/understanding-machine-learning.jpg",
      description: "المفاهيم الأساسية لتعلّم الآلة: تعريفه، وأهم أنواع نماذجه، ومدخل إلى التعلّم العميق، وحدوده."
    }
  ],
  skillCategories: [
    {
      name: "الذكاء الاصطناعي والأتمتة",
      skills: [
        { name: "n8n", level: 85 },
        { name: "Python للذكاء الاصطناعي", level: 75 },
        { name: "تنسيق النماذج اللغوية (LLM)", level: 80 },
        { name: "أنظمة الفرز الآلي", level: 82 },
        { name: "هندسة الأوامر (Prompt Engineering)", level: 88 }
      ]
    },
    {
      name: "تقنيات التطوير",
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
      name: "الأنظمة القائمة وتطبيقات سطح المكتب",
      skills: [
        { name: "WinDev", level: 95 },
        { name: "WebDev", level: 90 },
        { name: "C#\u200E (أساسي)", level: 40 },
        { name: "Java (أساسي)", level: 40 }
      ]
    },
    {
      name: "قواعد البيانات",
      skills: [
        { name: "SQL Server", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "PostgreSQL", level: 75 },
        { name: "MongoDB", level: 82 },
        { name: "Firebase", level: 82 }
      ]
    },
    {
      name: "الدعم التقني والأدوات",
      skills: [
        { name: "Active Directory", level: 80 },
        { name: "Citrix", level: 75 },
        { name: "TeamViewer", level: 85 },
        { name: "Windows Server", level: 78 },
        { name: "حزمة Office", level: 90 }
      ]
    },
    {
      name: "اللغات",
      skills: [
        { name: "العربية (اللغة الأم)", level: 100 },
        { name: "الفرنسية (بطلاقة)", level: 90 },
        { name: "الإنجليزية (B1 - جيد)", level: 65 }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "Gaztrack Pro",
      description: "منصة لوجستية تنقل عمليات توزيع الغاز من الورق إلى نظام رقمي، فتتفادى الأخطاء اليدوية وتحسّن سلسلة التوريد. تتابع العمل لحظة بلحظة، من تسجيل السائق لمبيعاته على الجوال إلى لوحات متابعة المخزون الموجّهة للإدارة.",
      techStack: ["Flutter", "Dart", "Firebase", "Google Maps API"],
      type: "Mobile & Web",
      types: ["Mobile", "Web"],
      image: GAZTRACK_IMAGE_URL
    },
    {
      id: 2,
      title: "نظام إدارة الموازين",
      description: "تطبيق صناعي طُوّر لشركة BONNA Tunisia لإدارة الموازين الصناعية وربطها بنظام ERP المركزي.",
      techStack: ["WinDev", "SQL Server", "اتصال المنفذ التسلسلي"],
      type: "Desktop"
    },
    {
      id: 3,
      title: "Mind Screen",
      description: "أداة للكشف المبكر في مجال الصحة النفسية تعمل بالذكاء الاصطناعي، وتستند إلى المقياسين السريريين PHQ-9 وGAD-7 لتقديم فرز أولي آلي وتوجيه طبي ذكي. يُجري مساعد صوتي ذكي تقييمات منظّمة ويفسّر نتائجها، ثم يوجّه المستخدم إلى مسار الرعاية المناسب.",
      techStack: ["Flutter", "Dart", "Firebase", "ذكاء اصطناعي صوتي", "تنسيق LLM"],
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
      { name: 'نبذة عني', href: '#about', id: 'about' },
      { name: 'الخبرات', href: '#experience', id: 'experience' },
      { name: 'المهارات', href: '#skills', id: 'skills' },
      { name: 'المشاريع', href: '#projects', id: 'projects' },
      { name: 'التعليم', href: '#education', id: 'education' },
      { name: 'اتصل بي', href: '#contact', id: 'contact' },
    ],
    common: {
      pageTitle: "أحمد زنودة - مطوّر برمجيات",
      home: "الرئيسية",
      hireMe: "وظّفني",
      toggleTheme: "تغيير المظهر",
      toggleMenu: "فتح القائمة أو إغلاقها",
      backToTop: "العودة إلى الأعلى",
      aiAutomation: "الأتمتة بالذكاء الاصطناعي",
      privacy: "الخصوصية",
      changeLanguage: "تغيير اللغة",
    },
    hero: {
      greeting: "مرحبًا، أنا",
      headline: "برمجيات قابلة للتوسّع وأتمتة ذكية للشركات الحديثة.",
      contactBtn: "احجز استشارتك المجانية",
      downloadBtn: "تحميل السيرة الذاتية",
      cvMenuTitle: "اختر لغة السيرة الذاتية",
      scroll: "مرّر للأسفل",
      roles: ["خبير أتمتة بالذكاء الاصطناعي", "مطوّر Flutter", "خبير MERN Stack", "مهندس برمجيات"]
    },
    about: {
      title: "نبذة عني",
      ctaBtn: "وظّفني",
      stats: { years: "سنوات خبرة", projects: "مشروعًا منجزًا", technologies: "تقنيات", dedication: "التزام" },
      cards: {
        frontend: { title: "الواجهات الأمامية", desc: "ReactJS, Flutter, TypeScript" },
        backend: { title: "الواجهات الخلفية", desc: "NodeJS, MongoDB, SQL" },
        legacy: { title: "الأنظمة القائمة", desc: "WinDev وتطبيقات سطح المكتب" },
        ai: { title: "الذكاء الاصطناعي والأتمتة", desc: "n8n والنماذج اللغوية (LLM) ومسارات العمل الذكية" },
      }
    },
    experience: {
      title: "الخبرات المهنية",
      subtitle: "مسيرتي المهنية وأبرز محطاتها",
      currentBadge: "حاليًا"
    },
    skills: {
      title: "مهاراتي",
      subtitle: "التقنيات والأدوات التي أعمل بها",
      searchPlaceholder: "ابحث عن مهارة (مثل React أو SQL)...",
      noResults: "لا توجد مهارة تطابق بحثك."
    },
    projects: {
      title: "أعمالي",
      subtitle: "مختارات من المشاريع التي طوّرتها",
      sourceBtn: "الكود",
      demoBtn: "عرض تجريبي",
      websiteBtn: "الموقع",
      scaleLabel: "ميزان",
      filters: {
        all: "كل المشاريع",
        mobile: "جوال",
        web: "ويب",
        desktop: "سطح المكتب"
      }
    },
    education: {
      title: "التعليم والشهادات",
      subtitle: "المسار الأكاديمي والتطوير المهني",
      badge: "المسار الأكاديمي",
      certsTitle: "شهادات الذكاء الاصطناعي وPython",
      certsSubtitle: "دورات حديثة أواكب بها مستجدات الذكاء الاصطناعي وPython. اضغط على أي شهادة لتكبيرها.",
      verifyBtn: "التحقق من الشهادة",
      certsPrev: "الشهادات السابقة",
      certsNext: "الشهادات التالية",
      certsClose: "إغلاق"
    },
    contact: {
      title: "لنعمل معًا",
      subtitle: "هل تريد تطوير عملك ببرمجيات قابلة للتوسّع وأتمتة ذكية؟ احجز استشارة مجانية مدتها 30 دقيقة، نحدّد فيها فرص الأتمتة الأكثر أثرًا ونضع خارطة طريق تناسب شركتك.",
      phoneLabel: "الهاتف",
      emailLabel: "البريد الإلكتروني",
      locationLabel: "الموقع",
      formTitle: "أرسل رسالة",
      nameLabel: "الاسم",
      emailInputLabel: "البريد الإلكتروني",
      messageLabel: "الرسالة",
      sendBtn: "إرسال الرسالة",
      sendingBtn: "جارٍ الإرسال...",
      sentBtn: "تم إرسال الرسالة!",
      errorBtn: "حدث خطأ",
      socialTitle: "تواصل معي على الشبكات",
      copy: "نسخ",
      copied: "تم النسخ!",
      namePlaceholder: "اسمك",
      emailPlaceholder: "name@example.com",
      messagePlaceholder: "حدّثني عن مشروعك...",
      errors: {
        wait: "يُرجى الانتظار {s} ثانية قبل إرسال رسالة أخرى.",
        nameTooLong: "الاسم طويل جدًا.",
        messageTooLong: "الرسالة طويلة جدًا. الحد الأقصى 2000 حرف.",
        empty: "أصبحت الرسالة فارغة بعد إزالة الروابط والوسوم منها.",
        config: "إعدادات إرسال البريد غير متوفرة.",
        sendFailed: "تعذّر الإرسال. يُرجى المحاولة لاحقًا.",
      },
      footer: "جميع الحقوق محفوظة."
    },
    gaztrackPro: {
      backBtn: "العودة إلى الموقع",
      description: [
        "Gaztrack Pro منصة لوجستية تنقل عمليات توزيع الغاز بالكامل إلى نظام رقمي، فتقضي على الأخطاء اليدوية وغياب الشفافية اللذين يلازمان سلاسل التوريد المعتمدة على الورق.",
        "تجمع المنصة بين تطبيق جوال للسائقين يسجّلون به مبيعاتهم بدقة وفي لحظتها أثناء جولاتهم، ولوحة إدارة على الويب تمنح مديري العمليات رؤية كاملة لنشاط السائقين ومستويات المخزون وأداء التوصيل.",
        "طوّرت المنصةَ شركة **GDH Management and Consulting** حيث كنت المطوّر الرئيسي. وتستبدل Gaztrack Pro الإجراءات اليدوية المتفرقة بسلسلة توريد رقمية موحّدة، تقلّل الأخطاء وتوفّر لكل مستويات المؤسسة معلومات تساعد على اتخاذ القرار."
      ],
      webDashboard: "لوحة الإدارة على الويب",
      mobileApp: "تطبيق الجوال",
      featuresTitle: "أهم المزايا",
      features: [
        "متابعة لحظية لمبيعات السائقين وعمليات التوصيل",
        "رقمنة سلسلة التوريد والتخلص من أخطاء العمل الورقي",
        "لوحة متابعة للإدارة مع تحليلات المخزون والأداء",
        "مطابقة آلية للمخزون ونظام تنبيهات"
      ],
      demoBtnLabel: "اطلب عرضًا تجريبيًا",
      demoMessage: "أرغب في طلب عرض تجريبي لتطبيق \"Gaztrack Pro\"."
    },
    mindScreen: {
      backBtn: "العودة إلى الموقع",
      tagline: "فرز أولي في الصحة النفسية بالذكاء الاصطناعي: حين يلتقي العلم السريري بالأتمتة الذكية.",
      description: [
        "Mind Screen أداة للكشف المبكر في مجال الصحة النفسية تعمل بالذكاء الاصطناعي، وتستند إلى المقياسين السريريين PHQ-9 وGAD-7 لتقديم فرز أولي آلي وتوجيه طبي ذكي، فتنقل أتمتة القرار بمستوى أنظمة المؤسسات إلى رعاية الصحة النفسية.",
        "بدلًا من النماذج الجامدة، يخوض المستخدم حوارًا صوتيًا طبيعيًا مع مساعد ذكي يعتمد على نموذج لغوي كبير (LLM). يُجري النظام تقييمات منظّمة، ويفسّر النتائج وفق عتبات سريرية معتمدة، ثم يوجّه المستخدم تلقائيًا إلى مسار الرعاية المناسب، دون تدخل بشري في مرحلة الفرز."
      ],
      comingSoon: "قريبًا",
      androidAvailable: "متاح الآن",
      playStoreBtnLabel: "حمّله من Google Play",
      inDevelopment: "قيد التطوير",
      highlightsTitle: "لماذا Mind Screen؟",
      highlights: {
        voice: "واجهة صوتية أولًا: تحدّث بشكل طبيعي، والذكاء الاصطناعي يستمع ويتكيّف ويحسب النتيجة لحظيًا.",
        ai: "محرك فرز يعتمد على نموذج لغوي (LLM) ويسترشد بمقياسي PHQ-9 وGAD-7 وغيرهما من المقاييس السريرية المعتمدة دوليًا.",
        privacy: "تُعالَج جميع التقييمات محليًا وبسرّية، ولا تُشارَك النتائج مع أي طرف ثالث.",
        crossPlatform: "متعدد المنصات (Android وiOS والويب)، مع توجيه آلي إلى مسارات الرعاية منذ اليوم الأول."
      },
      assessmentsTitle: "مقاييس معتمدة سريريًا",
      assessments: {
        phq9: { domain: "الاكتئاب", desc: "استبيان صحة المريض (Patient Health Questionnaire): المرجع الأساسي لقياس أعراض الاكتئاب آليًا والفرز الأولي." },
        gad7: { domain: "القلق", desc: "مقياس اضطراب القلق العام: تصنيف آلي لدرجة الشدة، واسع الاستخدام في البيئات السريرية." },
        loneliness: { scale: "UCLA", domain: "الوحدة", desc: "يقيّم مدى شعور الشخص بالترابط الاجتماعي، ويقترح تلقائيًا مسارات الدعم المناسبة." },
        burnout: { scale: "MBI", domain: "الاحتراق الوظيفي", desc: "يقيس الإرهاق العاطفي والذهني، ويغذّي تنبيهات آلية خاصة بالصحة المهنية." }
      },
      howItWorksTitle: "خطوات الفرز الآلي",
      steps: [
        "يختار المستخدم مقياس التقييم (PHQ-9 أو GAD-7 أو غيرهما)",
        "يبدأ المساعد الصوتي الذكي الجلسة ويُجري المقابلة",
        "يقيّم النموذج اللغوي (LLM) الإجابات لحظيًا وفق العتبات السريرية",
        "يقدّم النظام ملخصًا مفسَّرًا ويوجّه إلى الرعاية المناسبة"
      ],
      disclaimerTitle: "ملاحظة مهمة",
      disclaimer: "Mind Screen أداة آلية للكشف المبكر والفرز، وليست خدمة تشخيص سريري. وعند رصد مستوى خطر مرتفع، يوصي النظام تلقائيًا باستشارة مختص مؤهل في الصحة النفسية.",
      demoBtnLabel: "اطلب عرضًا تجريبيًا",
      demoUnavailableHint: "هذه الميزة متاحة قريبًا",
      websiteBtnLabel: "زيارة الموقع",
      websiteCardBadge: "الويب — متاح"
    }
  }
};
