import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import { Github, MessageSquare, PlayCircle, ShieldCheck } from "lucide-react";
import Shell, { Lang } from "./Shell";
import "../index.css";

// Démo D2 : widget de chat n8n (mode Embedded Chat) relié au workflow « D2 – Channel: Web chat »
// Widget officiel n8n chargé depuis jsDelivr, version figée (pas de dépendance npm : @n8n/chat tire des modules natifs)
const CHAT_JS = "https://cdn.jsdelivr.net/npm/@n8n/chat@2.5.5/dist/chat.bundle.es.js";
const WEBHOOK = "https://n8n.ahmedznouda.com/webhook/191e40b0-b860-4f2a-8fab-70c17e1d94f7/chat";
const VIDEO = "https://youtu.be/C1Cli_Cvosg";
const REPO = "https://github.com/Aomine3500/d2-ai-real-estate-assistant-n8n";

const TITLES: Record<Lang, string> = {
  en: "Live demo: AI assistant for a real estate agency — Ahmed Znouda",
  fr: "Démo en direct : assistant IA pour agence immobilière — Ahmed Znouda",
  ar: "عرض مباشر: مساعد ذكي لوكالة عقارية — أحمد زنودة",
};

const t = {
  en: {
    badge: "Live demo · fictional agency",
    h1: "Try the AI assistant for real estate agencies",
    intro:
      "This assistant answers the prospects of Orange Grove Realty, a fictional agency in Austin, Texas. Ask about listings, the deposit or a viewing: it answers from the agency's own data, in your language, and books a viewing only after you say yes.",
    tryTitle: "Things to try",
    tries: [
      "I'm looking for a 2-bedroom apartment to rent, up to $2,500 a month.",
      "How much is the security deposit?",
      "Can I visit OG-102 next Tuesday at 10 AM?",
      "Bonjour, je cherche une maison à acheter à Austin.",
    ],
    note:
      "Fictional data: viewings go to a demo calendar. Please do not share real personal data. The demo is limited to 20 messages per visitor.",
    videoTitle: "Watch the 2-minute video",
    videoText: "The full flow, including the calendar, the manager alerts and the leads sheet.",
    repoTitle: "Workflows and documentation",
    repoText: "6 n8n workflows, User Guide and Technical Handover on GitHub.",
    safeTitle: "Built to stay on task",
    safeText: "A guardrail checks every message; bookings need a clear yes; changes go to a person.",
    ctaTitle: "Want this for your agency?",
    ctaText: "It works on your website, WhatsApp or Telegram, with your listings, your calendar and your rules.",
    ctaButton: "See the offers",
  },
  fr: {
    badge: "Démo en direct · agence fictive",
    h1: "Testez l'assistant IA pour agences immobilières",
    intro:
      "Cet assistant répond aux prospects d'Orange Grove Realty, une agence fictive à Austin (Texas). Posez une question sur les biens, la caution ou une visite : il répond à partir des données de l'agence, dans votre langue, et ne réserve une visite qu'après votre « oui ». La démo est en anglais, mais vous pouvez lui écrire en français ou en arabe.",
    tryTitle: "Exemples à essayer",
    tries: [
      "I'm looking for a 2-bedroom apartment to rent, up to $2,500 a month.",
      "How much is the security deposit?",
      "Can I visit OG-102 next Tuesday at 10 AM?",
      "Bonjour, je cherche une maison à acheter à Austin.",
    ],
    note:
      "Données fictives : les visites vont dans un agenda de démonstration. Ne partagez pas de données personnelles réelles. La démo est limitée à 20 messages par visiteur.",
    videoTitle: "Voir la vidéo de 2 minutes",
    videoText: "Le parcours complet, avec l'agenda, les alertes du responsable et le fichier des prospects.",
    repoTitle: "Workflows et documentation",
    repoText: "6 workflows n8n, guide utilisateur et documentation technique sur GitHub.",
    safeTitle: "Conçu pour rester dans son rôle",
    safeText: "Un garde-fou vérifie chaque message ; une réservation exige un « oui » clair ; les changements vont à une personne.",
    ctaTitle: "Le même assistant pour votre agence ?",
    ctaText: "Sur votre site, WhatsApp ou Telegram, avec vos biens, votre agenda et vos règles.",
    ctaButton: "Voir les offres",
  },
  ar: {
    badge: "عرض مباشر · وكالة افتراضية",
    h1: "جرّب المساعد الذكي للوكالات العقارية",
    intro:
      "يرد هذا المساعد على العملاء المحتملين لوكالة Orange Grove Realty، وهي وكالة افتراضية في أوستن بولاية تكساس. اسأله عن العقارات أو مبلغ التأمين أو موعد زيارة: يجيبك من بيانات الوكالة وبلغتك، ولا يحجز أي زيارة إلا بعد أن تقول «نعم». واجهة العرض بالإنجليزية، لكن يمكنك الكتابة إليه بالعربية.",
    tryTitle: "أمثلة لتجربتها",
    tries: [
      "أبحث عن شقة بغرفتي نوم للإيجار، بحد أقصى 2500 دولار شهريًا.",
      "كم يبلغ مبلغ التأمين؟",
      "هل يمكنني زيارة العقار OG-102 يوم الثلاثاء القادم الساعة 10 صباحًا؟",
      "I'm looking for a house to buy in Austin.",
    ],
    note:
      "البيانات وهمية: تُسجَّل الزيارات في تقويم تجريبي. يُرجى عدم مشاركة بيانات شخصية حقيقية. العرض محدود بـ 20 رسالة لكل زائر.",
    videoTitle: "شاهد الفيديو (دقيقتان)",
    videoText: "المسار الكامل، مع التقويم وتنبيهات المدير وجدول العملاء المحتملين.",
    repoTitle: "مسارات العمل والتوثيق",
    repoText: "6 مسارات عمل n8n ودليل المستخدم وملف التسليم التقني على GitHub.",
    safeTitle: "مصمَّم ليلتزم بمهمته",
    safeText: "يفحص حاجز أمان كل رسالة، ويتطلب الحجز «نعم» صريحة، وتُحال طلبات التعديل إلى شخص.",
    ctaTitle: "هل تريد مثله لوكالتك؟",
    ctaText: "يعمل على موقعك أو WhatsApp أو Telegram، بعقاراتك وتقويمك وقواعدك.",
    ctaButton: "اطّلع على الخدمات",
  },
} satisfies Record<Lang, unknown>;

const ChatBox: React.FC = () => {
  const started = useRef(false);
  useEffect(() => {
    // StrictMode lance les effets deux fois en développement : un seul widget
    if (started.current) return;
    started.current = true;
    import(/* @vite-ignore */ CHAT_JS).then(({ createChat }) =>
      createChat({
      webhookUrl: WEBHOOK,
      target: "#d2-chat",
      mode: "fullscreen",
      loadPreviousSession: false,
      showWelcomeScreen: false,
      defaultLanguage: "en",
      initialMessages: ["Hi! I'm the Orange Grove Realty assistant. Are you looking to rent or buy in Austin?"],
      i18n: {
        en: {
          title: "Orange Grove Realty",
          subtitle: "Ask about our properties or book a viewing",
          footer: "",
          getStarted: "New conversation",
          inputPlaceholder: "Type your question…",
          closeButtonTooltip: "Close",
        },
      },
      })
    );
  }, []);
  return (
    <div
      id="d2-chat"
      dir="ltr"
      className="d2-chat h-[620px] w-full overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 shadow-xl"
    />
  );
};

const Card: React.FC<{ icon: React.ReactNode; title: string; text: string; href?: string }> = ({ icon, title, text, href }) => {
  const body = (
    <div className="card h-full rounded-2xl p-5">
      <div className="mb-2 flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
        <span className="text-primary-500">{icon}</span>
        {title}
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300">{text}</p>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block transition-transform hover:-translate-y-0.5">
      {body}
    </a>
  ) : (
    body
  );
};

const Demo: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = t[lang];
  return (
    <section className="section-base py-12 md:py-16">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-200">
          {c.badge}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">{c.h1}</h1>
        <p className="mt-4 max-w-3xl text-gray-600 dark:text-gray-300">{c.intro}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          <ChatBox />
          <aside className="flex flex-col gap-4">
            <div className="card rounded-2xl p-5">
              <div className="mb-3 flex items-center gap-2 font-semibold">
                <MessageSquare size={18} className="text-primary-500" />
                {c.tryTitle}
              </div>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {c.tries.map((q) => (
                  <li key={q} dir="auto" className="rounded-lg bg-white/60 px-3 py-2 dark:bg-white/5">
                    {q}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">{c.note}</p>
            </div>
            <Card icon={<PlayCircle size={18} />} title={c.videoTitle} text={c.videoText} href={VIDEO} />
            <Card icon={<Github size={18} />} title={c.repoTitle} text={c.repoText} href={REPO} />
            <Card icon={<ShieldCheck size={18} />} title={c.safeTitle} text={c.safeText} />
          </aside>
        </div>

        <div className="card mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold">{c.ctaTitle}</h2>
            <p className="mt-1 text-gray-600 dark:text-gray-300">{c.ctaText}</p>
          </div>
          <a
            href="/automatisation-ia/"
            className="btn-gradient inline-flex items-center justify-center gap-2 px-6 py-3"
          >
            {c.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Shell title={TITLES} defaultLang="en">
      {(lang) => <Demo lang={lang} />}
    </Shell>
  </React.StrictMode>
);
