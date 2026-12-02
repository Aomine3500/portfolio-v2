import React from "react";
import ReactDOM from "react-dom/client";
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
} from "lucide-react";
import Shell, { Lang } from "./Shell";
import "../index.css";

const EMAIL = "ahmed.znouda@gmail.com";
const D1_REPO = "https://github.com/Aomine3500/d1-assistant-devis-n8n";

const mailto = (lang: Lang, offer?: string) => {
  const subject =
    lang === "fr"
      ? `Appel découverte${offer ? ` – ${offer}` : ""}`
      : `Discovery call${offer ? ` – ${offer}` : ""}`;
  const body =
    lang === "fr"
      ? "Bonjour Ahmed,\n\nMon entreprise : \nCe que je voudrais automatiser : \nMes disponibilités pour un appel de 20 min : \n\nMerci !"
      : "Hi Ahmed,\n\nMy company: \nWhat I would like to automate: \nMy availability for a 20-minute call: \n\nThanks!";
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

interface Offer {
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
      { icon: <RefreshCw size={22} />, title: "Maintenance — optionnelle", text: "Surveillance, corrections et petites évolutions chaque mois, sans engagement." },
    ],
    offersTitle: "Les offres",
    from: "à partir de",
    offers: [
      {
        icon: <FileText size={26} />,
        name: "Assistant devis IA",
        price: "300 $",
        badge: "Démo disponible",
        forWho: "Artisans, rénovation, services aux particuliers et aux entreprises",
        points: [
          "Lit les demandes reçues par e-mail ou formulaire",
          "Calcule le devis à partir de votre catalogue de prix",
          "Prépare le devis PDF et le brouillon de réponse",
          "Vous demande validation en 1 clic (Telegram)",
          "Relances automatiques et rapport du soir",
        ],
      },
      {
        icon: <Users size={26} />,
        name: "Relance et qualification des prospects",
        price: "250 $",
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
        icon: <Receipt size={26} />,
        name: "Traitement de factures et documents",
        price: "350 $",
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
        price: "450 $",
        forWho: "Besoin spécifique, application interne ou client",
        points: [
          "Application web, mobile ou outil interne",
          "React, Flutter, Node.js, WinDev selon le contexte",
          "IA intégrée là où elle fait gagner du temps",
          "Prix final sur devis après l'appel découverte",
        ],
      },
    ] as Offer[],
    maintTitle: "Maintenance mensuelle",
    perMonth: "/mois",
    maint: [
      { name: "Essentiel", price: "59 $", points: ["Surveillance des workflows et alertes d'erreur", "Corrections incluses", "1 h d'ajustements par mois"] },
      { name: "Plus", price: "99 $", points: ["Tout Essentiel", "3 h d'ajustements par mois", "Rapport mensuel et petites évolutions"] },
    ],
    trustTitle: "Sécurité d'abord",
    trust: [
      { title: "Validation humaine obligatoire", text: "Aucun e-mail, devis ou paiement ne part sans votre accord explicite." },
      { title: "Testé contre les e-mails piégés", text: "Instruction cachée, demande de données, changement de destinataire, faux message « système », lien urgent : 5 attaques sur 5 bloquées sur la démo." },
      { title: "Installé chez vous", text: "Le système tourne sur votre compte ou votre serveur : vous restez propriétaire de vos données et de vos workflows." },
      { title: "Aucune clé en clair", text: "Mots de passe et clés d'API stockés uniquement dans les identifiants chiffrés de n8n, webhooks protégés." },
    ],
    demoTitle: "La démo : Assistant devis IA",
    demoText:
      "Un artisan fictif reçoit des demandes de devis par e-mail. L'assistant extrait le besoin, calcule le prix depuis le catalogue, génère le PDF et prépare la réponse ; l'artisan valide sur son téléphone.",
    demoBtn: "Voir le code et la vidéo sur GitHub",
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Combien coûtent les outils ?", a: "Les frais d'IA et d'hébergement sont payés directement par vous, en général 5 à 20 $ par mois pour une PME. Je vous aide à choisir l'option la moins chère." },
      { q: "Avec quels outils travaillez-vous ?", a: "n8n, Gmail ou Outlook, Google Sheets, Telegram ou WhatsApp, et des modèles d'IA comme Claude, GPT ou Llama, selon votre budget." },
      { q: "Comment se passe le paiement ?", a: "Acompte de 50 % au démarrage du pilote, solde à la livraison. Paiement via Upwork, Mostaql, Payoneer ou virement." },
      { q: "Vous êtes en Tunisie : et pour les clients tunisiens ?", a: "Tarifs en dinars sur demande, et rendez-vous possible dans le Grand Tunis." },
      { q: "Dans quelles langues ?", a: "Français, anglais et arabe, pour vous comme pour vos clients." },
    ],
    finalTitle: "Une tâche répétitive vous prend des heures ?",
    finalText: "Parlons-en 20 minutes. Si l'automatisation ne vous fait pas gagner de temps, je vous le dirai.",
    priceNote: "Prix de lancement HT, hors frais d'outils. Tarifs en dinars pour la Tunisie sur demande.",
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
      { icon: <RefreshCw size={22} />, title: "Maintenance — optional", text: "Monitoring, fixes and small improvements every month, no lock-in." },
    ],
    offersTitle: "Services",
    from: "from",
    offers: [
      {
        icon: <FileText size={26} />,
        name: "AI Quote Assistant",
        price: "$300",
        badge: "Live demo",
        forWho: "Tradespeople, renovation, home and business services",
        points: [
          "Reads requests received by email or web form",
          "Prices the quote from your own price list",
          "Prepares the PDF quote and the reply draft",
          "Asks for your approval in one tap (Telegram)",
          "Automatic follow-ups and evening report",
        ],
      },
      {
        icon: <Users size={26} />,
        name: "Lead follow-up & qualification",
        price: "$250",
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
        icon: <Receipt size={26} />,
        name: "Invoice & document processing",
        price: "$350",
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
        price: "$450",
        forWho: "Specific needs, internal or customer-facing apps",
        points: [
          "Web app, mobile app or internal tool",
          "React, Flutter, Node.js or WinDev depending on context",
          "AI built in where it saves time",
          "Final price quoted after the discovery call",
        ],
      },
    ] as Offer[],
    maintTitle: "Monthly maintenance",
    perMonth: "/month",
    maint: [
      { name: "Essential", price: "$59", points: ["Workflow monitoring and error alerts", "Fixes included", "1 hour of adjustments per month"] },
      { name: "Plus", price: "$99", points: ["Everything in Essential", "3 hours of adjustments per month", "Monthly report and small improvements"] },
    ],
    trustTitle: "Security first",
    trust: [
      { title: "Human approval required", text: "No email, quote or payment goes out without your explicit approval." },
      { title: "Tested against malicious emails", text: "Hidden instructions, data requests, recipient changes, fake “system” messages, urgent links: 5 out of 5 attacks blocked on the demo." },
      { title: "Installed on your side", text: "The system runs on your own account or server: you keep ownership of your data and workflows." },
      { title: "No plain-text secrets", text: "Passwords and API keys live only in n8n's encrypted credentials; webhooks are protected." },
    ],
    demoTitle: "The demo: AI Quote Assistant",
    demoText:
      "A fictional contractor receives quote requests by email. The assistant extracts the need, prices it from the catalog, generates the PDF and drafts the reply; the contractor approves from their phone.",
    demoBtn: "See the code and video on GitHub",
    faqTitle: "FAQ",
    faq: [
      { q: "How much do the tools cost?", a: "AI and hosting fees are paid directly by you, usually $5 to $20 per month for a small business. I help you pick the cheapest option." },
      { q: "Which tools do you use?", a: "n8n, Gmail or Outlook, Google Sheets, Telegram or WhatsApp, and AI models such as Claude, GPT or Llama, depending on your budget." },
      { q: "How does payment work?", a: "50% deposit when the pilot starts, balance on delivery. Payment via Upwork, Mostaql, Payoneer or bank transfer." },
      { q: "Which languages?", a: "English, French and Arabic, for you and for your customers." },
    ],
    finalTitle: "Is a repetitive task eating your hours?",
    finalText: "Let's talk for 20 minutes. If automation won't save you time, I'll tell you.",
    priceNote: "Launch prices, excluding taxes and tool fees.",
  },
};

const Services: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = t[lang];
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden section-base">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent-500/10 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <p className="text-sm font-semibold tracking-wide text-primary-500 mb-4">{c.kicker}</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl">
            {c.h1a} <span className="text-gradient">{c.h1b}</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl">{c.lead}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href={mailto(lang)} className="btn-gradient inline-flex items-center justify-center gap-2 px-7 py-4">
              <Mail size={18} /> {c.cta}
            </a>
            <a href="#demo" className="btn-outline inline-flex items-center justify-center gap-2 px-7 py-4">
              {c.ctaDemo} <ArrowRight size={18} />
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
                  <span className="text-3xl font-extrabold text-gradient">{o.price}</span>
                </p>
                <ul className="space-y-2 mb-8 flex-1">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-2 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 size={18} className="text-primary-500 shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
                <a href={mailto(lang, o.name)} className="btn-outline inline-flex items-center justify-center gap-2 px-6 py-3 text-sm">
                  {c.cta.split("(")[0].trim()} <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>

          {/* Maintenance */}
          <h3 className="text-2xl font-bold mt-16 mb-6">{c.maintTitle}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {c.maint.map((m) => (
              <div key={m.name} className="card p-7">
                <div className="flex items-baseline justify-between mb-4">
                  <h4 className="text-lg font-bold">{m.name}</h4>
                  <p>
                    <span className="text-2xl font-extrabold">{m.price}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{c.perMonth}</span>
                  </p>
                </div>
                <ul className="space-y-2">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-2 text-gray-700 dark:text-gray-300">
                      <CheckCircle2 size={18} className="text-primary-500 shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">{c.priceNote}</p>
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
          <a href={mailto(lang)} className="btn-gradient inline-flex items-center justify-center gap-2 px-8 py-4">
            <Mail size={18} /> {c.cta}
          </a>
        </div>
      </section>
    </>
  );
};

const titles = { fr: t.fr.title, en: t.en.title };

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Shell title={titles}>{(lang) => <Services lang={lang} />}</Shell>
  </React.StrictMode>
);
