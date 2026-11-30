'use client';
import {useLanguage} from '@/components/language/LanguageProvider';
import {YeferTechMark} from '@/components/branding/BrandMarks';
import {FiArrowUp,FiGithub,FiLinkedin} from 'react-icons/fi';
import {contactLinks} from '@/components/portfolio/contactLinks';
import styles from './Footer.module.css';
export const Footer=()=>{
 const {t}=useLanguage();
 const links=[['#habilidades',t('Habilidades','Skills')],['#experiencia',t('Experiencia','Experience')],['#proyectos',t('Proyectos','Projects')],['#contacto',t('Contacto','Contact')]];
 return <footer className={styles.footer}><div className={styles.container}>
 <div className={styles.main}><a href="#inicio" className={styles.brand}><YeferTechMark/><span><strong>YeferTech</strong><small>{t('Ingeniería con propósito','Engineering with purpose')}</small></span></a>
 <nav className={styles.nav} aria-label={t('Navegación del pie de página','Footer navigation')}>{links.map(([url,label])=><a key={url} href={url}>{label}</a>)}</nav>
 <div className={styles.social}><a href={contactLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub/></a><a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin/></a><a href="#inicio" aria-label={t('Volver al inicio','Back to top')}><FiArrowUp/></a></div></div>
 <div className={styles.end}><small>© {new Date().getFullYear()} YeferTech · {t('Desarrollado por Camilo Zaque','Developed by Camilo Zaque')}</small><svg viewBox="0 0 144 18" aria-hidden="true" fill="none"><path d="M0 9H44L52 2H92L100 9H144" stroke="currentColor" strokeWidth="1"/><circle cx="72" cy="2" r="2" fill="currentColor"/></svg></div></div></footer>;
};
