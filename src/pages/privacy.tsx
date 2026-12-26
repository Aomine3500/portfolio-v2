import React from "react";
import ReactDOM from "react-dom/client";
import Shell, { Lang } from "./Shell";
import "../index.css";

const UPDATED = { fr: "2 décembre 2026", en: "December 2, 2026", ar: "2 ديسمبر 2026" };
const EMAIL = "ahmed.znouda@gmail.com";

interface Block {
  h: string;
  p: string[];
}

const t: Record<Lang, { title: string; h1: string; updated: string; blocks: Block[] }> = {
  fr: {
    title: "Politique de confidentialité — Ahmed Znouda",
    h1: "Politique de confidentialité",
    updated: "Dernière mise à jour",
    blocks: [
      {
        h: "Qui suis-je",
        p: [
          `Ce site (ahmedznouda.com) est édité par Ahmed Znouda, développeur indépendant basé en Tunisie. Pour toute question sur vos données : ${EMAIL}.`,
        ],
      },
      {
        h: "Données collectées",
        p: [
          "Formulaire de contact : votre nom, votre adresse e-mail et votre message. Ils sont transmis par le service EmailJS uniquement pour que je puisse vous répondre.",
          "E-mails que vous m'envoyez directement : conservés dans ma messagerie pour le suivi de notre échange.",
          "Le site n'utilise ni cookie publicitaire ni outil de suivi. Il enregistre seulement dans votre navigateur votre choix de langue et de thème (clair ou sombre).",
        ],
      },
      {
        h: "Utilisation et durée de conservation",
        p: [
          "Vos données servent uniquement à répondre à votre demande et, si nous travaillons ensemble, à la réalisation et à la facturation de la mission. Elles ne sont ni vendues ni cédées.",
          "Elles sont conservées le temps de notre échange, puis au maximum 3 ans après notre dernier contact, sauf obligation légale de conservation plus longue (facturation).",
        ],
      },
      {
        h: "Démonstrations d'automatisation et données Google",
        p: [
          "Mes démonstrations (par exemple l'Assistant devis IA, hébergé sur n8n.ahmedznouda.com) accèdent à Gmail, Google Sheets, Google Docs et Google Drive uniquement sur mes propres comptes, avec des données fictives.",
          "L'utilisation et le transfert vers toute autre application des informations reçues des API Google respectent la politique relative aux données utilisateur des services d'API Google (Google API Services User Data Policy), y compris les exigences d'utilisation limitée (Limited Use).",
          "Pour un client, les automatisations sont installées sur son propre compte ou son propre serveur : ses données restent chez lui.",
        ],
      },
      {
        h: "Hébergement et prestataires",
        p: [
          "Le site est hébergé par Cloudflare. Les messages du formulaire transitent par EmailJS. Ces prestataires traitent les données techniques nécessaires à leur service (adresse IP, journaux).",
        ],
      },
      {
        h: "Vos droits",
        p: [
          `Vous pouvez à tout moment demander l'accès, la correction ou la suppression de vos données, ou vous opposer à leur utilisation, en écrivant à ${EMAIL}. Je réponds dans un délai d'un mois.`,
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy — Ahmed Znouda",
    h1: "Privacy Policy",
    updated: "Last updated",
    blocks: [
      {
        h: "Who I am",
        p: [
          `This website (ahmedznouda.com) is run by Ahmed Znouda, an independent developer based in Tunisia. For any question about your data: ${EMAIL}.`,
        ],
      },
      {
        h: "Data collected",
        p: [
          "Contact form: your name, email address and message. They are sent through the EmailJS service only so that I can reply to you.",
          "Emails you send me directly: kept in my mailbox to follow up on our conversation.",
          "The site uses no advertising cookies and no tracking tools. It only stores your language and theme (light or dark) choice in your browser.",
        ],
      },
      {
        h: "Use and retention",
        p: [
          "Your data is used only to answer your request and, if we work together, to deliver and invoice the project. It is never sold or shared.",
          "It is kept for the duration of our exchange, then for at most 3 years after our last contact, unless a longer period is legally required (invoicing).",
        ],
      },
      {
        h: "Automation demos and Google user data",
        p: [
          "My demos (for example the AI Quote Assistant, hosted on n8n.ahmedznouda.com) access Gmail, Google Sheets, Google Docs and Google Drive only on my own accounts, with fictional data.",
          "The use and transfer to any other app of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
          "For clients, automations are installed on their own account or server: their data stays with them.",
        ],
      },
      {
        h: "Hosting and providers",
        p: [
          "The site is hosted by Cloudflare. Contact form messages go through EmailJS. These providers process the technical data needed for their service (IP address, logs).",
        ],
      },
      {
        h: "Your rights",
        p: [
          `You can request access to, correction or deletion of your data, or object to its use, at any time by writing to ${EMAIL}. I reply within one month.`,
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية — أحمد زنودة",
    h1: "سياسة الخصوصية",
    updated: "آخر تحديث",
    blocks: [
      {
        h: "من أنا",
        p: [
          `يدير هذا الموقع (ahmedznouda.com) أحمد زنودة، مطوّر مستقل مقيم في تونس. لأي سؤال حول بياناتك: ${EMAIL}.`,
        ],
      },
      {
        h: "البيانات التي أجمعها",
        p: [
          "نموذج التواصل: اسمك وبريدك الإلكتروني ورسالتك. تُرسَل عبر خدمة EmailJS لغرض واحد هو أن أتمكن من الرد عليك.",
          "الرسائل التي ترسلها إليّ مباشرة: أحتفظ بها في بريدي لمتابعة تواصلنا.",
          "لا يستخدم الموقع ملفات تعريف ارتباط إعلانية ولا أدوات تتبّع. كل ما يحفظه في متصفحك هو اختيارك للغة والمظهر (فاتح أو داكن).",
        ],
      },
      {
        h: "استخدام البيانات ومدة حفظها",
        p: [
          "تُستخدم بياناتك للرد على طلبك فقط، ولتنفيذ المشروع وإصدار فواتيره إذا عملنا معًا. ولا تُباع ولا تُشارَك مع أي جهة.",
          "تُحفظ البيانات طوال فترة تواصلنا، ثم لمدة أقصاها 3 سنوات بعد آخر تواصل بيننا، ما لم يفرض القانون مدة أطول (الفواتير).",
        ],
      },
      {
        h: "العروض التجريبية للأتمتة وبيانات Google",
        p: [
          "تصل عروضي التجريبية (مثل مساعد عروض الأسعار الذكي المستضاف على n8n.ahmedznouda.com) إلى Gmail وGoogle Sheets وGoogle Docs وGoogle Drive على حساباتي الخاصة فقط، وببيانات وهمية.",
          "يلتزم استخدام المعلومات الواردة من واجهات Google API ونقلها إلى أي تطبيق آخر بسياسة بيانات المستخدم لخدمات Google API (Google API Services User Data Policy)، بما في ذلك متطلبات الاستخدام المحدود (Limited Use).",
          "أما للعملاء، فتُثبَّت الأتمتة على حساب العميل أو خادمه الخاص: تبقى بياناته لديه.",
        ],
      },
      {
        h: "الاستضافة ومقدّمو الخدمات",
        p: [
          "الموقع مستضاف لدى Cloudflare، وتمر رسائل النموذج عبر EmailJS. يعالج مقدّما الخدمة هذان البيانات التقنية اللازمة لعملهما (عنوان IP والسجلات).",
        ],
      },
      {
        h: "حقوقك",
        p: [
          `يمكنك في أي وقت طلب الاطلاع على بياناتك أو تصحيحها أو حذفها، أو الاعتراض على استخدامها، بالكتابة إلى ${EMAIL}. أرد خلال شهر واحد.`,
        ],
      },
    ],
  },
};

const Privacy: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = t[lang];
  return (
    <section className="section-base py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">{c.h1}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-12">
          {c.updated}
          {lang === "fr" ? " : " : ": "}
          {UPDATED[lang]}
        </p>
        <div className="space-y-10">
          {c.blocks.map((b) => (
            <div key={b.h}>
              <h2 className="text-xl font-bold mb-3">{b.h}</h2>
              <div className="space-y-3 text-gray-700 dark:text-gray-300 leading-relaxed">
                {b.p.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const titles = { fr: t.fr.title, en: t.en.title, ar: t.ar.title };

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Shell title={titles}>{(lang) => <Privacy lang={lang} />}</Shell>
  </React.StrictMode>
);
