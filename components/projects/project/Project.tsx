'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import { BrandMark } from '@/components/branding/BrandMarks';
import Link from 'next/link';
import { useEffect, useId, useRef } from 'react';
import { FiX, FiTarget, FiCheckCircle, FiCode, FiInfo } from 'react-icons/fi';
import styles from './Project.module.css';
import { CaseStudy } from './CaseStudy';
import { ProjectGallery } from './ProjectGallery';
import { TechnologyIcon, groupTechnologies } from './TechnologyIcon';

interface ProjectProps {
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  skills: string[];
  url: string;
  featured?: boolean;
  isOpen: boolean;
  onDismiss: () => void;
  purpose: string;
  features: string[];
  technologies: string[];
  note?: string;
}

export const Project = ({ title, subtitle, description, skills, url, isOpen, onDismiss, purpose, features, technologies, note }: ProjectProps) => {
  const { t, language } = useLanguage();
  const groupLabels: Record<string,string> = {'Lenguajes y arquitectura':'Languages and architecture','Datos y almacenamiento':'Data and storage','Documentos y multimedia':'Documents and multimedia','Seguridad e identidad':'Security and identity','Automatización y servicios':'Automation and services','Interfaz y experiencia':'Interface and user experience','Otras herramientas':'Other tools'};
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const previousOverflow = useRef('');
  const returnFocus = useRef<HTMLElement|null>(null);
  useEffect(() => {
    const node = dialog.current;
    if (!isOpen || !node || node.open) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    previousOverflow.current = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      if (node.open) node.close();
      document.body.style.overflow = previousOverflow.current;
    };
  }, [isOpen]);
  const onClose = () => {
    document.body.style.overflow = previousOverflow.current;
    returnFocus.current?.focus({ preventScroll: true });
    onDismiss();
  };
  return (
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className={styles.dialogContent}>
          <header className={styles.dialogHeader}>
            <BrandMark name={title} compact/>
            <div><span className={styles.dialogEyebrow}>{subtitle}</span><h2 id={titleId}>{title}</h2></div>
            <button type="button" className={styles.close} aria-label={t("Cerrar ficha del proyecto","Close project details")} onClick={() => dialog.current?.close()}><FiX aria-hidden="true"/></button>
          </header>
          <div className={styles.dialogBody}>
            <section><p>{description}</p><div className={styles.techList}>{skills.map(skill => <span key={skill} className={styles.techItem}><TechnologyIcon name={skill}/>{skill === "IA" ? t("IA","AI") : skill}</span>)}</div></section>
            <section><h3><FiTarget aria-hidden="true"/> {t('Propósito','Purpose')}</h3><p>{purpose}</p></section>
            <section><h3><FiCheckCircle aria-hidden="true"/> {t('Funciones principales','Key features')}</h3><ul className={styles.featureList}>{features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
            <section><h3><FiCode aria-hidden="true"/> {t('Tecnologías y herramientas','Technologies and tools')}</h3><div className={styles.techGroups}>{groupTechnologies(technologies).map(group => <div key={group.label} className={styles.techGroup}><h4>{language === 'en' ? groupLabels[group.label] ?? group.label : group.label}</h4><div className={styles.techList}>{group.names.map(tech => <span key={tech} className={styles.techItem}><TechnologyIcon name={tech}/><span>{tech}</span></span>)}</div></div>)}</div></section>

            <CaseStudy name={title}/>
            <ProjectGallery title={title}/>
            {note && <p className={styles.note}><FiInfo aria-hidden="true"/><span>{note}</span></p>}
          </div>
          <footer className={styles.dialogFooter}>{url && <Link href={url} target="_blank" rel="noopener noreferrer">{t('Ver repositorio','View repository')}</Link>}<button type="button" onClick={() => dialog.current?.close()}>{t('Cerrar','Close')}</button></footer>
        </div>
      </dialog>
  );
};
