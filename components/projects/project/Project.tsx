'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import { BrandMark } from '@/components/branding/BrandMarks';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { FiX, FiTarget, FiCheckCircle, FiCode, FiInfo, FiLayers, FiGrid, FiArrowUpRight, FiArrowRight } from 'react-icons/fi';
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
  const body = useRef<HTMLDivElement>(null);
  const [tab,setTab]=useState('overview');
  const [progress,setProgress]=useState(0);
  const tabs=[{id:'overview',label:t('Visión general','Overview'),Icon:FiTarget},{id:'features',label:t('Funciones','Features'),Icon:FiGrid},{id:'architecture',label:t('Arquitectura','Architecture'),Icon:FiLayers},{id:'technology',label:t('Tecnologías','Technologies'),Icon:FiCode}];
  const navigate=(id:string)=>{setTab(id);setProgress(0);body.current?.scrollTo({top:0,behavior:'auto'});};
  const updateProgress=()=>{const node=body.current;if(node){const max=node.scrollHeight-node.clientHeight;setProgress(max>0?node.scrollTop/max:1);}};
  useEffect(()=>{if(!isOpen)return;setTab('overview');setProgress(0);},[isOpen]);
  useEffect(()=>{if(!isOpen)return;const node=body.current;if(!node)return;updateProgress();const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(updateProgress):null;observer?.observe(node);return()=>observer?.disconnect();},[isOpen,tab]);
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
            <div className={styles.modalMark}><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" className={styles.markGuide}/><circle cx="50" cy="50" r="46" pathLength="1" className={styles.markTrace}/><circle cx="50" cy="4" r="2.5" className={styles.markDot}/></svg><BrandMark name={title} compact/></div>
            <div className={styles.headerIdentity}><span className={styles.dialogEyebrow}>YeferTech · {subtitle}</span><h2 id={titleId}>{title}</h2></div>
            <button type="button" className={styles.close} aria-label={t("Cerrar ficha del proyecto","Close project details")} onClick={() => dialog.current?.close()}><FiX aria-hidden="true"/></button>
          </header>
          <nav className={styles.modalNav} aria-label={t('Secciones del proyecto','Project sections')}>{tabs.map(({id,label,Icon})=><button key={id} type="button" aria-pressed={tab===id} onClick={()=>navigate(id)}><Icon aria-hidden="true"/><span>{label}</span></button>)}</nav>
          <div className={styles.readingTrack} aria-hidden="true"><span style={{transform:'scaleX('+progress+')'}}/></div>
          <div ref={body} onScroll={updateProgress} className={styles.dialogBody}>
            <div key={tab} className={styles.tabContent}>
            {tab==='overview'&&<>
              <section className={styles.overview}><div className={styles.sectionKicker}>01 / {t('Visión general','Overview')}</div><h3>{description}</h3><div className={styles.techList}>{skills.map(skill=><span key={skill} className={styles.techItem}><TechnologyIcon name={skill}/>{skill==='IA'?t('IA','AI'):skill}</span>)}</div><svg viewBox="0 0 240 80" className={styles.overviewCircuit} aria-hidden="true"><path d="M0 65H50L85 30H130L160 10H240M85 30V75H205" pathLength="1"/><circle cx="85" cy="30" r="4"/><circle cx="205" cy="75" r="3"/></svg></section>
              <section className={styles.contentCard}><h3><FiTarget aria-hidden="true"/> {t('Propósito','Purpose')}</h3><p>{purpose}</p></section>
              <div className={styles.quickNav}>{tabs.slice(1).map(({id,label,Icon})=><button key={id} type="button" onClick={()=>navigate(id)}><Icon aria-hidden="true"/><span>{label}</span><FiArrowRight aria-hidden="true"/></button>)}</div>
              <ProjectGallery title={title}/>
              {note&&<p className={styles.note}><FiInfo aria-hidden="true"/><span>{note}</span></p>}
            </>}
            {tab==='features'&&<section><div className={styles.sectionKicker}>02 / {t('Capacidades','Capabilities')}</div><h3>{t('Funciones principales','Key features')}</h3><div className={styles.featureGrid}>{features.map((feature,i)=><article className={styles.featureCard} key={feature} style={{animationDelay:Math.min(i,8)*60+'ms'}}><div className={styles.featureIcon}><FiCheckCircle aria-hidden="true"/><span>{String(i+1).padStart(2,'0')}</span></div><p>{feature}</p></article>)}</div></section>}
            {tab==='architecture'&&<div className={styles.architecture}><div className={styles.sectionKicker}>03 / {t('Diseño de la solución','Solution design')}</div><CaseStudy name={title}/></div>}
            {tab==='technology'&&<section><div className={styles.sectionKicker}>04 / {t('Stack tecnológico','Technology stack')}</div><h3><FiCode aria-hidden="true"/> {t('Tecnologías y herramientas','Technologies and tools')}</h3><div className={styles.techGroups}>{groupTechnologies(technologies).map((group,i)=><div key={group.label} className={styles.techGroup} style={{animationDelay:Math.min(i,8)*45+'ms'}}><h4><span>{String(i+1).padStart(2,'0')}</span>{language==='en'?groupLabels[group.label]??group.label:group.label}</h4><div className={styles.techList}>{group.names.map(tech=><span key={tech} className={styles.techItem}><TechnologyIcon name={tech}/><span>{tech}</span></span>)}</div></div>)}</div></section>}
            </div>
          </div>
          <footer className={styles.dialogFooter}>{url && <Link href={url} target="_blank" rel="noopener noreferrer">{t('Ver repositorio','View repository')} <FiArrowUpRight aria-hidden="true"/></Link>}<button type="button" onClick={() => dialog.current?.close()}>{t('Cerrar','Close')}</button></footer>
        </div>
      </dialog>
  );
};
