'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import Link from 'next/link';
import Image from 'next/image';
import { Switch } from '@/components';
import { PiMoonStarsFill } from "react-icons/pi";
import styles from './Header.module.css';

export const Header = () => {
  const { t, language, setLanguage } = useLanguage();
  return (
    <header className={styles.header}>
      <div>
        <Link href="/">
          <span className="yefertech-brand" role="img" aria-label="YeferTech"><Image className="brand-light" src="/img/yefertech-light.png" alt="" width={64} height={50} unoptimized /><Image className="brand-dark" src="/img/yefertech-dark.png" alt="" width={64} height={50} unoptimized /></span>
        </Link>
        <div className={styles.controls}>
          <div className={styles.languageSwitch} role="group" aria-label={t('Idioma','Language')}>
            <button type="button" lang="es" aria-label="Español" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <div className={styles['switch-mode']}>
            <Switch />
            <span className={styles['switch-mode__icon']}>
              <PiMoonStarsFill />
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}