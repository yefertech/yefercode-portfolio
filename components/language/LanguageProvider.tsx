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
    const root=document.getElementById('portfolio-story');
    if(root){root.classList.remove('motion-language');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){void root.offsetWidth;root.classList.add('motion-language');const done=(event:AnimationEvent)=>{if(event.target===root){root.classList.remove('motion-language');root.removeEventListener('animationend',done);}};root.addEventListener('animationend',done);return()=>{root.classList.remove('motion-language');root.removeEventListener('animationend',done);};}}

  }, [language]);
  function setLanguage(value: Language) {
    if(value===language)return;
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
