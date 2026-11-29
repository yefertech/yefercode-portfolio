'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import Link from 'next/link';
import styles from './Footer.module.css';
import Image from 'next/image';

const year = new Date().getFullYear();

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <Link href="#inicio">
          <span className="yefertech-brand" role="img" aria-label="YeferTech"><Image className="brand-light" src="/img/yefertech-light.png" alt="" width={64} height={50} unoptimized /><Image className="brand-dark" src="/img/yefertech-dark.png" alt="" width={64} height={50} unoptimized /></span>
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