'use client';
import { useRouter } from 'next/navigation';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
export type Language = 'es' | 'en';
const LanguageContext = createContext<{language: Language; setLanguage: (language: Language) => void; t: (es: string, en: string) => string} | null>(null);
export function LanguageProvider({children,initialLanguage='es'}: {children: ReactNode;initialLanguage?: Language}) {
  const [language, setCurrent] = useState<Language>(initialLanguage);
  const router = useRouter();
  useEffect(() => {setCurrent(initialLanguage);},[initialLanguage]);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === 'en' ? 'YeferTech | Portfolio' : 'YeferTech | Portafolio';
  }, [language]);
  function setLanguage(value: Language) {
    setCurrent(value);
    router.push((value === 'en' ? '/en' : '/') + window.location.hash, {scroll:false});
    try { localStorage.setItem('yefertech-language', value); } catch {}
  }
  return <LanguageContext.Provider value={{language, setLanguage, t: (es, en) => language === 'en' ? en : es}}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('LanguageProvider is required');
  return context;
}
