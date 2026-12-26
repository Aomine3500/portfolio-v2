export type Language = 'en' | 'fr' | 'ar';

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
];

export const isRtl = (lang: Language) => lang === 'ar';

const toLanguage = (value: string | null): Language | null =>
  LANGUAGES.find((l) => l.code === value)?.code ?? null;

/** Language asked for by a shared link such as "/?lang=ar"; removed from the address so it can't override a later choice */
export const urlLanguage: Language | null = (() => {
  const url = new URL(window.location.href);
  const lang = toLanguage(url.searchParams.get('lang'));
  if (lang) {
    url.searchParams.delete('lang');
    window.history.replaceState(null, '', url);
  }
  return lang;
})();

export const savedLanguage = (): Language | null => {
  try {
    return toLanguage(localStorage.getItem('language'));
  } catch {
    return null; // storage unavailable
  }
};

export const saveLanguage = (lang: Language) => {
  try {
    localStorage.setItem('language', lang);
  } catch {
    /* storage unavailable */
  }
};

/** Sets lang, direction and title on the document (call from a layout effect, before anything is measured) */
export const applyLanguage = (lang: Language, title: string) => {
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
  document.title = title;
};

/** Nom affiché dans la barre de navigation et le pied de page */
export const displayName = (lang: Language) => (lang === 'ar' ? 'أحمد زنودة' : 'Ahmed Znouda');
