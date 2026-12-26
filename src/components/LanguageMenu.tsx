import React, { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { LANGUAGES, Language } from '../i18n';

interface LanguageMenuProps {
  language: Language;
  onChange: (lang: Language) => void;
  label: string;
}

const LanguageMenu: React.FC<LanguageMenuProps> = ({ language, onChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    menuRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();

    const handlePointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      setIsOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === 'Tab') {
      setIsOpen(false);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = [...(menuRef.current?.querySelectorAll<HTMLElement>('button') ?? [])];
      const index = items.indexOf(document.activeElement as HTMLElement);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      items[(index + step + items.length) % items.length]?.focus();
    }
  };

  return (
    <div ref={rootRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={label}
        data-testid="language-button"
        className="nav-pill flex items-center gap-1 p-2 rounded-full text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-primary-500"
      >
        <Globe size={20} />
        <span aria-hidden="true">{language.toUpperCase()}</span>
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={label}
          className="card absolute top-full end-0 mt-2 w-40 p-2 rounded-2xl"
          // `position` is repeated because .card sets it to relative; opaque fill so the page doesn't show through
          style={{ position: 'absolute', background: 'var(--gloss-sheen), var(--card-fill-solid)' }}
        >
          {LANGUAGES.map(({ code, label: name }) => (
            <button
              key={code}
              type="button"
              role="menuitemradio"
              aria-checked={code === language}
              lang={code}
              onClick={() => {
                onChange(code);
                setIsOpen(false);
                buttonRef.current?.focus();
              }}
              className={`nav-pill flex w-full items-center justify-between px-3 py-2 rounded-xl text-sm font-medium ${
                code === language ? 'text-primary-500' : 'text-gray-700 dark:text-gray-200'
              }`}
            >
              {name}
              {code === language && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageMenu;
