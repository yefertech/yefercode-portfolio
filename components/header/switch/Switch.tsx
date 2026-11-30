'use client';
import {transitionTheme} from '@/components/motion/transition';
import { useLanguage } from '@/components/language/LanguageProvider';
import { useEffect, useState } from 'react';
import styles from './Switch.module.css';
export const Switch = () => {
  const { t } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState<boolean | undefined>();
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const preference = () => { try { return localStorage.getItem('yefertech-theme'); } catch { return null; } };
    const sync = () => { const saved = preference(); setIsDarkMode(saved === 'dark' || (saved !== 'light' && media.matches)); };
    sync(); media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (isDarkMode === undefined) return;
    document.body.classList.toggle('dark-theme', isDarkMode);
    document.body.classList.toggle('light-theme', !isDarkMode);
  }, [isDarkMode]);
  return <label className={styles.switch}><input type="checkbox" aria-label={t("Activar tema oscuro","Enable dark mode")} checked={!!isDarkMode} onChange={e => { const dark = e.target.checked; transitionTheme(()=>{document.body.classList.toggle('dark-theme',dark);document.body.classList.toggle('light-theme',!dark);setIsDarkMode(dark);}); try { localStorage.setItem('yefertech-theme', dark ? 'dark' : 'light'); } catch {} }} /><span className={styles.slider}/></label>;
};
