import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { content } from "./constants";
import { ArrowUp } from "lucide-react";
import { ThemeProvider } from "./hooks/useTheme";
import { useGlossPointer } from "./hooks/useGlossPointer";
import { motion, AnimatePresence } from "framer-motion";

export type Language = "en" | "fr";

const AppContent: React.FC = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || "en";
  });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [prefillMessage, setPrefillMessage] = useState<string>('');
  const data = content[language];
  useGlossPointer();

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.title = content[language].ui.common.pageTitle;
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <Navbar language={language} setLanguage={setLanguage} ui={data.ui} />
      <main>
        <Hero data={data.personalInfo} ui={data.ui.hero} language={language} />
        <About data={data.personalInfo} ui={data.ui.about} />
        <Experience experiences={data.experiences} ui={data.ui.experience} />
        <Skills categories={data.skillCategories} ui={data.ui.skills} />
        <Projects projects={data.projects} ui={data.ui.projects} language={language} onRequestDemo={(msg) => {
          setPrefillMessage(msg);
          setTimeout(() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }} />
        <Education education={data.education} certifications={data.certifications} ui={data.ui.education} />
      </main>
      <Contact
        contactInfo={data.contactInfo}
        ui={data.ui.contact}
        personalInfo={data.personalInfo}
        navItems={data.ui.nav}
        prefillMessage={prefillMessage}
        onPrefillConsumed={() => setPrefillMessage('')}
      />

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 btn-gradient p-3 z-50 group"
            aria-label={data.ui.common.backToTop}
          >
            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
