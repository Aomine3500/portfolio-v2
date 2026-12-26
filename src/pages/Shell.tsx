import React, { useLayoutEffect, useState } from "react";
import { Moon, Sun, ArrowLeft } from "lucide-react";
import { ThemeProvider, useTheme } from "../hooks/useTheme";
import { useGlossPointer } from "../hooks/useGlossPointer";
import LanguageMenu from "../components/LanguageMenu";
import Logo from "../components/Logo";
import { Language, applyLanguage, displayName, saveLanguage, savedLanguage, urlLanguage } from "../i18n";

export type Lang = Language;

const t: Record<Lang, Record<"services" | "language" | "theme" | "role" | "portfolio" | "automation" | "privacy", string>> = {
  fr: {
    services: "Offres",
    language: "Changer de langue",
    theme: "Changer de thème",
    role: "Développeur Full-Stack & Automatisation IA, Tunisie",
    portfolio: "Portfolio",
    automation: "Automatisation IA",
    privacy: "Confidentialité",
  },
  en: {
    services: "Services",
    language: "Change language",
    theme: "Toggle theme",
    role: "Full-Stack Developer & AI Automation, Tunisia",
    portfolio: "Portfolio",
    automation: "AI Automation",
    privacy: "Privacy",
  },
  ar: {
    services: "الخدمات",
    language: "تغيير اللغة",
    theme: "تغيير المظهر",
    role: "مطوّر Full-Stack ومتخصص في الأتمتة بالذكاء الاصطناعي، تونس",
    portfolio: "معرض الأعمال",
    automation: "الأتمتة بالذكاء الاصطناعي",
    privacy: "الخصوصية",
  },
};

const initialLang = (forced?: Lang): Lang => {
  if (urlLanguage) return urlLanguage;
  const saved = savedLanguage();
  // Un visiteur arabophone garde l'arabe partout, même sur les pages à langue imposée
  if (saved === "ar") return saved;
  if (forced) return forced;
  if (saved) return saved;
  const browser = navigator.language?.toLowerCase() ?? "";
  return browser.startsWith("fr") ? "fr" : browser.startsWith("ar") ? "ar" : "en";
};

interface ShellProps {
  title: Record<Lang, string>;
  children: (lang: Lang) => React.ReactNode;
  /** Langue d'ouverture imposée (ex. page Tunisie en français), même si le visiteur a choisi une autre langue ailleurs (sauf l'arabe) */
  defaultLang?: Lang;
}

const Inner: React.FC<ShellProps> = ({ title, children, defaultLang }) => {
  const [lang, setLang] = useState<Lang>(() => initialLang(defaultLang));
  // Avec une langue imposée, on n'enregistre le choix que si le visiteur en choisit une (menu ou lien ?lang=)
  const [userChose, setUserChose] = useState(!defaultLang || !!urlLanguage);
  const { theme, toggleTheme } = useTheme();
  useGlossPointer();

  useLayoutEffect(() => {
    if (userChose) saveLanguage(lang);
    applyLanguage(lang, title[lang]);
  }, [lang, title, userChose]);

  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center glass-bar">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 group">
            <ArrowLeft size={18} className="text-gray-400 rtl:rotate-180 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
            <Logo language={lang} />
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/automatisation-ia/"
              className="hidden sm:inline nav-pill px-4 py-2 rounded-lg text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              {t[lang].services}
            </a>
            <LanguageMenu
              language={lang}
              label={t[lang].language}
              onChange={(next) => {
                setUserChose(true);
                setLang(next);
              }}
            />
            <button
              onClick={toggleTheme}
              className="nav-pill p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-primary-500"
              aria-label={t[lang].theme}
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">{children(lang)}</main>

      <footer className="border-t border-gray-200 dark:border-white/10 py-10 section-base">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <p>
            © {year} {displayName(lang)} —{" "}
            {t[lang].role}
          </p>
          <div className="flex gap-6">
            <a href="/" className="hover:text-primary-500">{t[lang].portfolio}</a>
            <a href="/automatisation-ia/" className="hover:text-primary-500">
              {t[lang].automation}
            </a>
            <a href="/confidentialite/" className="hover:text-primary-500">
              {t[lang].privacy}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const Shell: React.FC<ShellProps> = (props) => (
  <ThemeProvider>
    <Inner {...props} />
  </ThemeProvider>
);

export default Shell;
