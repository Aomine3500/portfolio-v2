import React, { useEffect, useState } from "react";
import { Globe, Moon, Sun, ArrowLeft } from "lucide-react";
import { ThemeProvider, useTheme } from "../hooks/useTheme";
import { useGlossPointer } from "../hooks/useGlossPointer";

export type Lang = "en" | "fr";

const initialLang = (forced?: Lang): Lang => {
  if (forced) return forced;
  try {
    const saved = localStorage.getItem("language");
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    /* stockage indisponible */
  }
  return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
};

interface ShellProps {
  title: Record<Lang, string>;
  children: (lang: Lang) => React.ReactNode;
  /** Langue d'ouverture imposée (ex. page Tunisie en français), même si le visiteur a choisi une autre langue ailleurs */
  defaultLang?: Lang;
}

const Inner: React.FC<ShellProps> = ({ title, children, defaultLang }) => {
  const [lang, setLang] = useState<Lang>(() => initialLang(defaultLang));
  // Avec une langue imposée, on n'enregistre le choix que si le visiteur clique sur FR/EN
  const [userChose, setUserChose] = useState(!defaultLang);
  const { theme, toggleTheme } = useTheme();
  useGlossPointer();

  useEffect(() => {
    try {
      if (userChose) localStorage.setItem("language", lang);
    } catch {
      /* stockage indisponible */
    }
    document.documentElement.lang = lang;
    document.title = title[lang];
  }, [lang, title, userChose]);

  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center glass-bar">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 group">
            <ArrowLeft size={18} className="text-gray-400 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xl md:text-2xl font-extrabold text-gradient tracking-tight">Ahmed Znouda</span>
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/automatisation-ia/"
              className="hidden sm:inline nav-pill px-4 py-2 rounded-lg text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              {lang === "fr" ? "Offres" : "Services"}
            </a>
            <button
              onClick={() => {
                setUserChose(true);
                setLang(lang === "en" ? "fr" : "en");
              }}
              className="nav-pill flex items-center gap-1 p-2 rounded-full text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-primary-500"
              aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
            >
              <Globe size={18} />
              {lang === "fr" ? "EN" : "FR"}
            </button>
            <button
              onClick={toggleTheme}
              className="nav-pill p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-primary-500"
              aria-label="Toggle theme"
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
            © {year} Ahmed Znouda —{" "}
            {lang === "fr" ? "Développeur Full-Stack & Automatisation IA, Tunisie" : "Full-Stack Developer & AI Automation, Tunisia"}
          </p>
          <div className="flex gap-6">
            <a href="/" className="hover:text-primary-500">Portfolio</a>
            <a href="/automatisation-ia/" className="hover:text-primary-500">
              {lang === "fr" ? "Automatisation IA" : "AI Automation"}
            </a>
            <a href="/confidentialite/" className="hover:text-primary-500">
              {lang === "fr" ? "Confidentialité" : "Privacy"}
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
