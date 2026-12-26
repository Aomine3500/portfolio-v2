import React, { useEffect, useState } from "react";
import {
  FileText,
  Users,
  Receipt,
  Wrench,
  ShieldCheck,
  PhoneCall,
  Rocket,
  RefreshCw,
  CheckCircle2,
  Github,
  Mail,
  ArrowRight,
  MessageCircle,
  MapPin,
  BookOpen,
} from "lucide-react";
import type { Lang } from "./Shell";
import { servicesAr, tunisiaAr } from "./services.ar";

const EMAIL = "ahmed.znouda@gmail.com";
const D1_REPO = "https://github.com/Aomine3500/d1-assistant-devis-n8n";
const D1_DOCS = `${D1_REPO}/tree/main/docs`;
const D2_DOCS = "https://github.com/Aomine3500/d2-ai-real-estate-assistant-n8n/tree/main/docs";
const D1_CASE_STUDY = "/case-studies/ai-quote-assistant.pdf";
// Numéro WhatsApp au format international, sans + ni espaces
const WHATSAPP = "21692258245";
export const INTL_PAGE = "/automatisation-ia/";
export const TN_PAGE = "/automatisation-ia/tunisie/";

export type Region = "intl" | "tn";

const whatsapp = (lang: Lang, offer?: string) => {
  const text = {
    fr: `Bonjour Ahmed, je vous contacte depuis votre site.${offer ? ` Je suis intéressé(e) par : ${offer}.` : ""}\nMon entreprise : `,
    en: `Hi Ahmed, I'm contacting you from your website.${offer ? ` I'm interested in: ${offer}.` : ""}\nMy company: `,
    ar: `مرحبًا أحمد، أتواصل معك من خلال موقعك.${offer ? ` أودّ الاستفسار عن خدمة: ${offer}.` : ""}\nشركتي: `,
  }[lang];
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
};

const mailto = (lang: Lang, offer?: string) => {
  const subject =
    { fr: "Appel découverte", en: "Discovery call", ar: "مكالمة تعارف" }[lang] + (offer ? ` – ${offer}` : "");
  const body = {
    fr: "Bonjour Ahmed,\n\nMon entreprise : \nCe que je voudrais automatiser : \nMes disponibilités pour un appel de 20 min : \n\nMerci !",
    en: "Hi Ahmed,\n\nMy company: \nWhat I would like to automate: \nMy availability for a 20-minute call: \n\nThanks!",
    ar: "مرحبًا أحمد،\n\nشركتي: \nما أودّ أتمتته: \nالأوقات المناسبة لي لمكالمة مدتها 20 دقيقة: \n\nشكرًا!",
  }[lang];
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

type PathId = "managed" | "client";

interface Plan {
  name: string;
  price: string;
  points: string[];
}

export interface SubPath {
  id: PathId;
  label: string;
  text: string;
  plans: Plan[];
}

export interface Offer {
  icon: React.ReactNode;
  name: string;
  price: string;
  forWho: string;
  points: string[];
  badge?: string;
}

const t = {
  fr: {
    title: "Automatisation IA pour PME — Ahmed Znouda",
    kicker: "Automatisation IA pour PME",
    h1a: "Vos demandes traitées par l'IA,",
    h1b: "validées par vous.",
    lead:
      "Je connecte vos e-mails, formulaires et documents à l'IA (n8n + LLM) pour préparer devis, réponses et saisies à votre place. Rien ne part sans votre clic.",
    cta: "Réserver un appel découverte gratuit (20 min)",
    ctaDemo: "Voir la démo",
    stepsTitle: "Comment ça se passe",
    steps: [
      { icon: <PhoneCall size={22} />, title: "Appel découverte — gratuit", text: "20 minutes pour comprendre votre besoin et vérifier que l'automatisation vaut le coup." },
      { icon: <Rocket size={22} />, title: "Pilote à prix fixe — 5 à 7 jours", text: "Un premier workflow livré, testé avec vos vrais cas. Acompte de 50 %, solde à la livraison." },
      { icon: <RefreshCw size={22} />, title: "Abonnement mensuel — mois d'installation offert", text: "Surveillance, corrections et évolutions chaque mois. Engagement de 3, 6 ou 12 mois." },
    ],
    offersTitle: "Les offres",
    from: "à partir de",
    offers: [
      {
        icon: <Users size={26} />,
        name: "Relance et qualification des prospects",
        price: "450 $",
        forWho: "Agences, formations, immobilier, B2B",
        points: [
          "Centralise les contacts (formulaires, e-mails, Google Sheets)",
          "Classe chaque prospect : chaud, tiède, froid",
          "Prépare une réponse personnalisée à valider",
          "Programme les relances pour ne plus en oublier",
          "Résumé quotidien des prospects à rappeler",
        ],
      },
      {
        icon: <FileText size={26} />,
        name: "Assistant devis IA",
        price: "500 $",
        badge: "Démo disponible",
        forWho: "Artisans, rénovation, services aux particuliers et aux entreprises",
        points: [
          "Lit les demandes reçues par e-mail ou formulaire",
          "Calcule le devis à partir de votre catalogue de prix",
          "Prépare le devis PDF et le brouillon de réponse",
          "Vous demande validation en 1 clic (Telegram)",
          "Rattache les réponses du client à son dossier, et rapport du soir",
        ],
      },
      {
        icon: <Receipt size={26} />,
        name: "Traitement de factures et documents",
        price: "550 $",
        forWho: "Comptabilité, achats, petites administrations",
        points: [
          "Extrait fournisseur, montants, TVA et échéance des PDF",
          "Contrôle la cohérence des totaux",
          "Saisit les données dans Sheets, Excel ou votre outil",
          "Signale les anomalies pour vérification humaine",
          "Alerte avant les échéances de paiement",
        ],
      },
      {
        icon: <Wrench size={26} />,
        name: "Outil sur mesure développé avec l'IA",
        price: "750 $",
        forWho: "Besoin spécifique, application interne ou client",
        points: [
          "Application web, mobile ou outil interne",
          "React, Flutter, Node.js, WinDev selon le contexte",
          "IA intégrée là où elle fait gagner du temps",
          "Prix final sur devis après l'appel découverte",
        ],
      },
    ] as Offer[],
    subTitle: "Abonnement mensuel",
    subLead: "Deux formules : je gère tout, ou le système tourne sur vos propres comptes. Le mois de l'installation est offert.",
    perMonth: "/mois",
    paths: [
      {
        id: "managed",
        label: "Clé en main",
        text: "J'héberge et je gère tout : serveur et frais d'IA inclus pour l'usage courant d'une PME. Vous n'avez rien à payer ailleurs.",
        plans: [
          { name: "Essentiel", price: "99 $", points: ["Hébergement et frais d'IA inclus", "Surveillance des workflows et alertes d'erreur", "Corrections incluses", "1 h d'ajustements par mois"] },
          { name: "Pro", price: "179 $", points: ["Tout Essentiel", "3 h d'ajustements par mois", "Rapport mensuel et petites évolutions"] },
        ],
      },
      {
        id: "client",
        label: "Sur vos comptes",
        text: "Le système tourne sur vos propres comptes (serveur, IA) : vous payez ces frais directement, en général 5 à 20 $ par mois.",
        plans: [
          { name: "Essentiel", price: "79 $", points: ["Surveillance des workflows et alertes d'erreur", "Corrections incluses", "1 h d'ajustements par mois"] },
          { name: "Pro", price: "149 $", points: ["Tout Essentiel", "3 h d'ajustements par mois", "Rapport mensuel et petites évolutions"] },
        ],
      },
    ] as SubPath[],
    subTerms: [
      "Engagement de 3, 6 ou 12 mois, puis mois par mois avec un préavis d'un mois.",
      "Si vous arrêtez, je vous remets l'export de vos workflows et de vos données.",
    ],
    trustTitle: "Sécurité d'abord",
    trust: [
      { title: "Validation humaine obligatoire", text: "Aucun e-mail, devis ou paiement ne part sans votre accord explicite." },
      { title: "Testé contre les e-mails piégés", text: "Instruction cachée, demande de données, changement de destinataire, faux message « système », lien urgent : 5 attaques sur 5 bloquées sur la démo." },
      { title: "Vos données restent à vous", text: "Sur vos comptes ou sur mon serveur selon la formule : vos workflows et vos données vous appartiennent, et vous récupérez leur export si vous arrêtez." },
      { title: "Aucune clé en clair", text: "Mots de passe et clés d'API stockés uniquement dans les identifiants chiffrés de n8n, webhooks protégés." },
    ],
    demoTitle: "La démo : Assistant devis IA",
    demoText:
      "Un artisan fictif reçoit des demandes de devis par e-mail. L'assistant extrait le besoin, calcule le prix depuis le catalogue, génère le PDF et prépare la réponse ; l'artisan valide sur son téléphone.",
    demoBtn: "Voir le code et la vidéo sur GitHub",
    docsTitle: "Documentation livrée",
    docsLead:
      "Chaque projet est livré avec une documentation écrite : vous pouvez utiliser le système, le vérifier et le transmettre sans dépendre de moi. Les deux démos en sont des exemples réels.",
    docs: [
      { title: "Guide utilisateur", text: "Écrit pour la personne qui utilise le système chaque jour : comment il fonctionne, la routine quotidienne, ce que vous pouvez modifier vous-même, ce qu'il ne fait pas, et que faire si quelque chose semble anormal." },
      { title: "Dossier technique de passation", text: "Pour la personne qui maintient le système : inventaire des workflows, description nœud par nœud, données stockées, identifiants nécessaires (jamais les secrets eux-mêmes), valeurs à configurer, gestion des erreurs et marche à suivre d'exploitation." },
      { title: "Exports et coûts", text: "Vos workflows exportés en fichiers, le détail des coûts mensuels d'utilisation et les tests réalisés, pour tout vérifier et pouvoir déplacer le système ailleurs." },
    ],
    caseD1: "Étude de cas : Assistant devis IA (PDF, en anglais)",
    docsD1: "Documentation de l'Assistant devis IA (en anglais)",
    docsD2: "Documentation de l'assistant immobilier IA (en anglais)",
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Combien coûtent les outils ?", a: "Avec la formule Clé en main, rien de plus : l'hébergement et les frais d'IA sont inclus. Avec la formule Sur vos comptes, vous les payez directement, en général 5 à 20 $ par mois pour une PME, et je vous aide à choisir l'option la moins chère." },
      { q: "Quelle durée d'engagement ?", a: "3, 6 ou 12 mois au choix, puis mois par mois avec un préavis d'un mois. Le mois de l'installation est offert. Si vous arrêtez, je vous remets l'export de vos workflows et de vos données." },
      { q: "Avec quels outils travaillez-vous ?", a: "n8n, Gmail ou Outlook, Google Sheets, Telegram ou WhatsApp, et des modèles d'IA comme Claude, GPT ou Llama, selon votre budget." },
      { q: "Comment se passe le paiement ?", a: "Acompte de 50 % au démarrage du pilote, solde à la livraison, puis abonnement mensuel à partir du deuxième mois. Paiement via Upwork, Mostaql, Payoneer ou virement." },
      { q: "Vous êtes en Tunisie : et pour les clients tunisiens ?", a: "Les tarifs en dinars sont sur une page dédiée (lien sous les prix), et rendez-vous possible dans le Grand Tunis." },
      { q: "Dans quelles langues ?", a: "Français, anglais et arabe, pour vous comme pour vos clients." },
    ],
    finalTitle: "Une tâche répétitive vous prend des heures ?",
    finalText: "Parlons-en 20 minutes. Si l'automatisation ne vous fait pas gagner de temps, je vous le dirai.",
    priceNote: "Prix de lancement, hors taxes.",
    altPricing: "Clients en Tunisie : voir les tarifs en dinars",
    tnBanner: "Vous êtes en Tunisie ? Voir les tarifs en dinars",
    orEmail: "ou par e-mail",
  },
  en: {
    title: "AI Automation for Small Businesses — Ahmed Znouda",
    kicker: "AI automation for small businesses",
    h1a: "Your requests handled by AI,",
    h1b: "approved by you.",
    lead:
      "I connect your emails, forms and documents to AI (n8n + LLMs) to prepare quotes, replies and data entry for you. Nothing is sent without your click.",
    cta: "Book a free discovery call (20 min)",
    ctaDemo: "See the demo",
    stepsTitle: "How it works",
    steps: [
      { icon: <PhoneCall size={22} />, title: "Discovery call — free", text: "20 minutes to understand your need and check that automation is worth it." },
      { icon: <Rocket size={22} />, title: "Fixed-price pilot — 5 to 7 days", text: "A first workflow delivered and tested on your real cases. 50% deposit, balance on delivery." },
      { icon: <RefreshCw size={22} />, title: "Monthly plan — setup month free", text: "Monitoring, fixes and improvements every month. 3-, 6- or 12-month commitment." },
    ],
    offersTitle: "Services",
    from: "from",
    offers: [
      {
        icon: <Users size={26} />,
        name: "Lead follow-up & qualification",
        price: "$450",
        forWho: "Agencies, training centers, real estate, B2B",
        points: [
          "Centralizes leads (forms, emails, Google Sheets)",
          "Scores each lead: hot, warm, cold",
          "Drafts a personalized reply for you to approve",
          "Schedules follow-ups so none slips through",
          "Daily summary of leads to call back",
        ],
      },
      {
        icon: <FileText size={26} />,
        name: "AI Quote Assistant",
        price: "$500",
        badge: "Live demo",
        forWho: "Tradespeople, renovation, home and business services",
        points: [
          "Reads requests received by email or web form",
          "Prices the quote from your own price list",
          "Prepares the PDF quote and the reply draft",
          "Asks for your approval in one tap (Telegram)",
          "Links the client's replies to their file, and evening report",
        ],
      },
      {
        icon: <Receipt size={26} />,
        name: "Invoice & document processing",
        price: "$550",
        forWho: "Accounting, purchasing, back offices",
        points: [
          "Extracts supplier, amounts, VAT and due date from PDFs",
          "Checks that totals add up",
          "Enters the data into Sheets, Excel or your tool",
          "Flags anomalies for human review",
          "Alerts you before payment due dates",
        ],
      },
      {
        icon: <Wrench size={26} />,
        name: "Custom AI-built tool",
        price: "$750",
        forWho: "Specific needs, internal or customer-facing apps",
        points: [
          "Web app, mobile app or internal tool",
          "React, Flutter, Node.js or WinDev depending on context",
          "AI built in where it saves time",
          "Final price quoted after the discovery call",
        ],
      },
    ] as Offer[],
    subTitle: "Monthly plan",
    subLead: "Two options: I run everything, or the system runs on your own accounts. The setup month is free.",
    perMonth: "/month",
    paths: [
      {
        id: "managed",
        label: "Fully managed",
        text: "I host and run everything: server and AI fees included for typical small-business usage. Nothing else to pay.",
        plans: [
          { name: "Essential", price: "$99", points: ["Hosting and AI fees included", "Workflow monitoring and error alerts", "Fixes included", "1 hour of adjustments per month"] },
          { name: "Pro", price: "$179", points: ["Everything in Essential", "3 hours of adjustments per month", "Monthly report and small improvements"] },
        ],
      },
      {
        id: "client",
        label: "On your accounts",
        text: "The system runs on your own accounts (server, AI): you pay those fees directly, usually $5 to $20 per month.",
        plans: [
          { name: "Essential", price: "$79", points: ["Workflow monitoring and error alerts", "Fixes included", "1 hour of adjustments per month"] },
          { name: "Pro", price: "$149", points: ["Everything in Essential", "3 hours of adjustments per month", "Monthly report and small improvements"] },
        ],
      },
    ] as SubPath[],
    subTerms: [
      "3-, 6- or 12-month commitment, then month to month with one month's notice.",
      "If you stop, I hand over a full export of your workflows and data.",
    ],
    trustTitle: "Security first",
    trust: [
      { title: "Human approval required", text: "No email, quote or payment goes out without your explicit approval." },
      { title: "Tested against malicious emails", text: "Hidden instructions, data requests, recipient changes, fake “system” messages, urgent links: 5 out of 5 attacks blocked on the demo." },
      { title: "Your data stays yours", text: "On your accounts or on my server, depending on the plan: your workflows and data belong to you, and you get a full export if you stop." },
      { title: "No plain-text secrets", text: "Passwords and API keys live only in n8n's encrypted credentials; webhooks are protected." },
    ],
    demoTitle: "The demo: AI Quote Assistant",
    demoText:
      "A fictional contractor receives quote requests by email. The assistant extracts the need, prices it from the catalog, generates the PDF and drafts the reply; the contractor approves from their phone.",
    demoBtn: "See the code and video on GitHub",
    docsTitle: "Documentation delivered",
    docsLead:
      "Every project is delivered with written documentation, so you can use, check and hand over the system without depending on me. The two demos are real examples.",
    docs: [
      { title: "User Guide", text: "Written for the person who uses the system every day: how it works, the daily routine, what you can change yourself, what it does not do, and what to do if something looks wrong." },
      { title: "Technical Handover", text: "For whoever maintains the system: workflow inventory, node-by-node reference, data stores, required credentials (never the secrets themselves), configuration values, error handling and an operations runbook." },
      { title: "Exports and costs", text: "Your workflows exported as files, the detailed monthly running costs and the tests that were run, so you can check everything and move the system elsewhere." },
    ],
    caseD1: "Case study: AI Quote Assistant (PDF)",
    docsD1: "AI Quote Assistant documentation",
    docsD2: "AI Real Estate Assistant documentation",
    faqTitle: "FAQ",
    faq: [
      { q: "How much do the tools cost?", a: "With the Fully managed plan, nothing extra: hosting and AI fees are included. With the On your accounts plan, you pay them directly, usually $5 to $20 per month for a small business, and I help you pick the cheapest option." },
      { q: "How long is the commitment?", a: "3, 6 or 12 months, your choice, then month to month with one month's notice. The setup month is free. If you stop, I hand over a full export of your workflows and data." },
      { q: "Which tools do you use?", a: "n8n, Gmail or Outlook, Google Sheets, Telegram or WhatsApp, and AI models such as Claude, GPT or Llama, depending on your budget." },
      { q: "How does payment work?", a: "50% deposit when the pilot starts, balance on delivery, then the monthly plan from the second month. Payment via Upwork, Mostaql, Payoneer or bank transfer." },
      { q: "Which languages?", a: "English, French and Arabic, for you and for your customers." },
    ],
    finalTitle: "Is a repetitive task eating your hours?",
    finalText: "Let's talk for 20 minutes. If automation won't save you time, I'll tell you.",
    priceNote: "Launch prices, excluding taxes.",
    altPricing: "Clients in Tunisia: see prices in dinars",
    tnBanner: "Based in Tunisia? See prices in dinars",
    orEmail: "or by email",
  },
  ar: servicesAr,
};

const tn = {
  fr: {
    kicker: "Automatisation IA pour PME en Tunisie",
    cta: "Discuter sur WhatsApp",
    prices: ["1 000 DT", "1 200 DT", "1 500 DT", "1 800 DT"],
    subPrices: { managed: ["250 DT", "450 DT"], client: ["200 DT", "400 DT"] },
    clientText: "Le système tourne sur vos propres comptes (serveur, IA) : vous payez ces frais directement, en général 15 à 60 DT par mois.",
    firstStep: {
      title: "Appel découverte — gratuit",
      text: "20 minutes par téléphone, sur WhatsApp ou sur place (Grand Tunis, Soliman, Grombalia) pour comprendre votre besoin.",
    },
    faq: [
      { q: "Combien coûtent les outils ?", a: "Avec la formule Clé en main, rien de plus : l'hébergement et les frais d'IA sont inclus, et vous payez tout en dinars, sans carte internationale. Avec la formule Sur vos comptes, vous les payez directement, en général 15 à 60 DT par mois pour une PME." },
      { q: "Quelle durée d'engagement ?", a: "3, 6 ou 12 mois au choix, puis mois par mois avec un préavis d'un mois. Le mois de l'installation est offert. Si vous arrêtez, je vous remets l'export de vos workflows et de vos données." },
      { q: "Avec quels outils travaillez-vous ?", a: "n8n, Gmail ou Outlook, Google Sheets, Telegram ou WhatsApp, et des modèles d'IA comme Claude, GPT ou Llama, selon votre budget." },
      { q: "Comment se passe le paiement ?", a: "En dinars, par virement bancaire : acompte de 50 % au démarrage du pilote, solde à la livraison, puis abonnement mensuel à partir du deuxième mois." },
      { q: "Vous pouvez vous déplacer ?", a: "Oui, dans le Grand Tunis et la région de Soliman–Grombalia. Ailleurs en Tunisie, tout se fait à distance : téléphone, WhatsApp ou visio." },
      { q: "Dans quelles langues ?", a: "Français, arabe et anglais, pour vous comme pour vos clients." },
    ],
    priceNote: "Prix de lancement en dinars tunisiens.",
    altPricing: "International clients: prices in USD",
  },
  en: {
    kicker: "AI automation for small businesses in Tunisia",
    cta: "Chat on WhatsApp",
    prices: ["1,000 TND", "1,200 TND", "1,500 TND", "1,800 TND"],
    subPrices: { managed: ["250 TND", "450 TND"], client: ["200 TND", "400 TND"] },
    clientText: "The system runs on your own accounts (server, AI): you pay those fees directly, usually 15 to 60 TND per month.",
    firstStep: {
      title: "Discovery call — free",
      text: "20 minutes by phone, on WhatsApp or in person (Greater Tunis, Soliman, Grombalia) to understand your need.",
    },
    faq: [
      { q: "How much do the tools cost?", a: "With the Fully managed plan, nothing extra: hosting and AI fees are included, and you pay everything in dinars, with no international card needed. With the On your accounts plan, you pay them directly, usually 15 to 60 TND per month for a small business." },
      { q: "How long is the commitment?", a: "3, 6 or 12 months, your choice, then month to month with one month's notice. The setup month is free. If you stop, I hand over a full export of your workflows and data." },
      { q: "Which tools do you use?", a: "n8n, Gmail or Outlook, Google Sheets, Telegram or WhatsApp, and AI models such as Claude, GPT or Llama, depending on your budget." },
      { q: "How does payment work?", a: "In dinars, by bank transfer: 50% deposit when the pilot starts, balance on delivery, then the monthly plan from the second month." },
      { q: "Can you come on site?", a: "Yes, in Greater Tunis and the Soliman–Grombalia area. Elsewhere in Tunisia, everything works remotely: phone, WhatsApp or video call." },
      { q: "Which languages?", a: "French, Arabic and English, for you and for your customers." },
    ],
    priceNote: "Launch prices in Tunisian dinars.",
    altPricing: "International clients: prices in USD",
  },
  ar: tunisiaAr,
};

export const TITLES: Record<Region, Record<Lang, string>> = {
  intl: { fr: t.fr.title, en: t.en.title, ar: t.ar.title },
  tn: {
    fr: "Automatisation IA pour PME en Tunisie — Ahmed Znouda",
    en: "AI Automation for Small Businesses in Tunisia — Ahmed Znouda",
    ar: tunisiaAr.title,
  },
};

const content = (lang: Lang, region: Region) => {
  const base = t[lang];
  if (region === "intl") return base;
  const x = tn[lang];
  return {
    ...base,
    kicker: x.kicker,
    cta: x.cta,
    steps: [{ ...base.steps[0], ...x.firstStep }, ...base.steps.slice(1)],
    offers: base.offers.map((o, i) => ({ ...o, price: x.prices[i] })),
    paths: base.paths.map((p) => ({
      ...p,
      text: p.id === "client" ? x.clientText : p.text,
      plans: p.plans.map((pl, i) => ({ ...pl, price: x.subPrices[p.id][i] })),
    })),
    faq: x.faq,
    priceNote: x.priceNote,
    altPricing: x.altPricing,
  };
};

// Visiteur probablement en Tunisie : fuseau horaire ou langue de l'appareil (aucun appel réseau).
// Windows règle souvent la Tunisie sur « Afrique centre-ouest » (Africa/Lagos), d'où le contrôle de la langue (fr-TN, ar-TN).
const useInTunisia = () => {
  const [inTunisia, setInTunisia] = useState(false);
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone === "Africa/Tunis";
      const langs = (navigator.languages ?? [navigator.language]).some((l) => /-TN$/i.test(l));
      setInTunisia(tz || langs);
    } catch {
      /* Intl indisponible */
    }
  }, []);
  return inTunisia;
};

const Services: React.FC<{ lang: Lang; region?: Region }> = ({ lang, region = "intl" }) => {
  const c = content(lang, region);
  const isTn = region === "tn";
  const inTunisia = useInTunisia();
  const [pathId, setPathId] = useState<PathId>("managed");
  const path = c.paths.find((p) => p.id === pathId) ?? c.paths[0];
  const contactHref = (offer?: string) => (isTn ? whatsapp(lang, offer) : mailto(lang, offer));
  const ext = isTn ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const CtaIcon = isTn ? MessageCircle : Mail;
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden section-base">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent-500/10 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          {!isTn && inTunisia && (
            <a
              href={TN_PAGE}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-semibold bg-primary-500/15 text-primary-600 dark:text-primary-400 hover:bg-primary-500/25 transition-colors"
            >
              <MapPin size={16} /> {c.tnBanner} <ArrowRight size={16} className="rtl:rotate-180" />
            </a>
          )}
          <p className="text-sm font-semibold tracking-wide text-primary-500 mb-4">{c.kicker}</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl">
            {c.h1a} <span className="text-gradient">{c.h1b}</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl">{c.lead}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href={contactHref()} {...ext} className="btn-gradient inline-flex items-center justify-center gap-2 px-7 py-4">
              <CtaIcon size={18} /> {c.cta}
            </a>
            <a href="#demo" className="btn-outline inline-flex items-center justify-center gap-2 px-7 py-4">
              {c.ctaDemo} <ArrowRight size={18} className="rtl:rotate-180" />
            </a>
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="section-alt py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">{c.stepsTitle}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {c.steps.map((s, i) => (
              <div key={s.title} className="card p-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-primary-500/15 text-primary-500 flex items-center justify-center">{s.icon}</span>
                  <span className="text-sm font-semibold text-gray-400">0{i + 1}</span>
                </div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offres */}
      <section id="offres" className="section-base py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">{c.offersTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {c.offers.map((o) => (
              <div key={o.name} className="card p-8 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white flex items-center justify-center shrink-0">
                    {o.icon}
                  </span>
                  {o.badge && (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      {o.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold">{o.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-4">{o.forWho}</p>
                <p className="mb-5">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{c.from} </span>
                  <span dir="auto" className="text-3xl font-extrabold text-gradient">{o.price}</span>
                </p>
                <ul className="space-y-2 mb-8 flex-1">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-2 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 size={18} className="text-primary-500 shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
                <a href={contactHref(o.name)} {...ext} className="btn-outline inline-flex items-center justify-center gap-2 px-6 py-3 text-sm">
                  {c.cta.split("(")[0].trim()} <ArrowRight size={16} className="rtl:rotate-180" />
                </a>
              </div>
            ))}
          </div>

          {/* Abonnement mensuel */}
          <h3 className="text-2xl font-bold mt-16 mb-2">{c.subTitle}</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-3xl">{c.subLead}</p>
          <div role="tablist" aria-label={c.subTitle} className="inline-flex flex-wrap gap-1 p-1 mb-4 rounded-full bg-primary-500/10">
            {c.paths.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === path.id}
                onClick={() => setPathId(p.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  p.id === path.id
                    ? "bg-primary-500 text-white shadow"
                    : "text-gray-600 dark:text-gray-300 hover:text-primary-500"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="mb-6 text-gray-700 dark:text-gray-300 max-w-3xl">{path.text}</p>
          <div className="grid md:grid-cols-2 gap-6">
            {path.plans.map((m) => (
              <div key={m.name} className="card p-7">
                <div className="flex items-baseline justify-between mb-4">
                  <h4 className="text-lg font-bold">{m.name}</h4>
                  <p>
                    <span dir="auto" className="text-2xl font-extrabold">{m.price}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{c.perMonth}</span>
                  </p>
                </div>
                <ul className="space-y-2">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 size={18} className="text-primary-500 shrink-0 mt-0.5" /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-1 text-sm text-gray-600 dark:text-gray-400">
            {c.subTerms.map((term) => (
              <li key={term}>• {term}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">{c.priceNote}</p>
          <a
            href={isTn ? INTL_PAGE : TN_PAGE}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-500 hover:underline"
          >
            {c.altPricing} <ArrowRight size={14} className="rtl:rotate-180" />
          </a>
        </div>
      </section>

      {/* Sécurité */}
      <section className="section-alt py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <ShieldCheck className="text-primary-500" size={34} /> {c.trustTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {c.trust.map((x) => (
              <div key={x.title} className="card p-7">
                <h3 className="text-lg font-bold mb-2">{x.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Démo */}
      <section id="demo" className="section-base py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">{c.demoTitle}</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl">{c.demoText}</p>
            </div>
            <a href={D1_REPO} target="_blank" rel="noopener noreferrer" className="btn-gradient inline-flex items-center justify-center gap-2 px-7 py-4">
              <Github size={18} /> {c.demoBtn}
            </a>
          </div>

          {/* Documentation livrée */}
          <div id="documentation" className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">{c.docsTitle}</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mb-8">{c.docsLead}</p>
            <div className="grid md:grid-cols-3 gap-6">
              {c.docs.map((d, i) => (
                <div key={d.title} className="card p-7">
                  <span className="w-10 h-10 rounded-full bg-primary-500/15 text-primary-500 flex items-center justify-center mb-4">
                    {[<BookOpen size={22} />, <Wrench size={22} />, <Github size={22} />][i]}
                  </span>
                  <h3 className="text-lg font-bold mb-2">{d.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{d.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-8 sm:flex-wrap text-sm font-semibold">
              <a href={D1_CASE_STUDY} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary-500 hover:underline">
                {c.caseD1} <ArrowRight size={14} className="rtl:rotate-180" />
              </a>
              <a href={D1_DOCS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary-500 hover:underline">
                {c.docsD1} <ArrowRight size={14} className="rtl:rotate-180" />
              </a>
              <a href={D2_DOCS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary-500 hover:underline">
                {c.docsD2} <ArrowRight size={14} className="rtl:rotate-180" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-alt py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">{c.faqTitle}</h2>
          <div className="space-y-4">
            {c.faq.map((f) => (
              <details key={f.q} className="card p-6 group">
                <summary className="font-semibold cursor-pointer list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-primary-500 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-gray-600 dark:text-gray-400">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Appel final */}
      <section className="section-base py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{c.finalTitle}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">{c.finalText}</p>
          <a href={contactHref()} {...ext} className="btn-gradient inline-flex items-center justify-center gap-2 px-8 py-4">
            <CtaIcon size={18} /> {c.cta}
          </a>
          {isTn && (
            <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              <a href={mailto(lang)} className="hover:text-primary-500 underline">
                {c.orEmail} : {EMAIL}
              </a>
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default Services;
