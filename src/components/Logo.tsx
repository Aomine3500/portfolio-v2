import React from 'react';
import { Language, displayName, isRtl } from '../i18n';

/** Nom suivi d'un curseur de saisie : à droite en français et en anglais, à gauche en arabe */
const Logo: React.FC<{ language: Language }> = ({ language }) => (
  <span
    dir={isRtl(language) ? 'rtl' : 'ltr'}
    className="logo inline-flex items-center gap-[0.16em] text-xl md:text-2xl font-bold leading-none tracking-tight whitespace-nowrap text-navy-900 dark:text-white"
  >
    {displayName(language)}
    <span aria-hidden="true" className="h-[1em] w-[0.5em] shrink-0 rounded-[0.06em] bg-gradient-to-br from-primary-500 to-accent-500" />
  </span>
);

export default Logo;
