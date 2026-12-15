'use client';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { english, portuguese } from '@/lib/language';

const key = 'hayversong-language';
const Language = createContext({ t: english, toggle: () => {} });
export function useTranslation() {
  return useContext(Language).t;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [pt, setPt] = useState(false);
  useEffect(() => {
    function restore() {
      try {
        setPt(localStorage.getItem(key) === 'pt-BR');
      } catch {
        /* Storage is optional. */
      }
    }
    restore();
    window.addEventListener('pageshow', restore);
    return () => window.removeEventListener('pageshow', restore);
  }, []);
  useEffect(() => {
    document.documentElement.lang = pt ? 'pt-BR' : 'en';
  }, [pt]);
  function toggle() {
    setPt(!pt);
    try {
      localStorage.setItem(key, pt ? 'en' : 'pt-BR');
    } catch {
      /* Keep the current page usable without storage. */
    }
  }
  return (
    <Language.Provider value={{ t: pt ? portuguese : english, toggle }}>
      {children}
    </Language.Provider>
  );
}

export function LanguageToggle() {
  const { t, toggle } = useContext(Language);
  const label = t('Switch to Portuguese', 'Mudar para inglês');
  return (
    <button
      type="button"
      className="pixel-btn pause-theme language-toggle"
      data-variant="ghost"
      title={label}
      aria-label={label}
      onClick={toggle}
    >
      {t('PT', 'EN')}
    </button>
  );
}
