'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import Link from 'next/link';
import styles from './Footer.module.css';
import { YeferTechMark } from '@/components/branding/BrandMarks';

const year = new Date().getFullYear();

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <Link href="#inicio">
          <YeferTechMark />
        </Link>
        <div className={styles.footer__text}>
          <p>
            © {year} YeferTech. {t('Desarrollado por Camilo Zaque con','Developed by Camilo Zaque with')} ❤️
          </p>
        </div>
      </div>
    </footer>
  )
}