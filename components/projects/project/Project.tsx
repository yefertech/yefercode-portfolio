'use client';
import { useLanguage } from '@/components/language/LanguageProvider';
import {ProductArtwork} from '@/components/branding/ProductArtwork';
import {OrbitSignal} from '@/components/motion/MotionPrimitives';
import {projectIdentity} from '@/components/branding/projectIdentity';
import { BrandMark } from '@/components/branding/BrandMarks';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { FiX, FiTarget, FiActivity, FiCode, FiInfo, FiLayers, FiGrid, FiArrowUpRight, FiArrowRight, FiSearch, FiChevronDown, FiFileText, FiShield, FiDatabase, FiMonitor, FiSettings, FiCalendar, FiFolder, FiBarChart, FiZap, FiBookOpen, FiPackage } from 'react-icons/fi';
import styles from './Project.module.css';
import {ProjectWorkflow,ProjectModules} from './ProjectWorkflow';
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

type Tab = 'overview'|'workflow'|'features'|'architecture'|'technology';
const featureIcon=(text:string)=>{
 if(/usuario|user|perfil|profile|permiso|permission|auditor|security|seguridad|access|acceso/i.test(text))return FiShield;
 if(/presupuest|budget|indicador|indicator|report|informe|evaluaci|assessment/i.test(text))return FiBarChart;
 if(/contrato|contract|document|archivo|file|publicaci|publication|evidencia|evidence/i.test(text))return FiFileText;
 if(/inventar|asset|custod|préstamo|loan/i.test(text))return FiPackage;
 if(/curso|course|lecci|lesson|ejercicio|exercise|quiz|simul/i.test(text))return FiBookOpen;
 if(/automat|integraci|integration|clasifica|classification/i.test(text))return FiZap;
 if(/agenda|plazo|deadline|seguimiento|tracking/i.test(text))return FiCalendar;
 if(/catálogo|catalog|biblioteca|library/i.test(text))return FiFolder;
 return FiSettings;
};
const groupLabels:Record<string,string>={'Lenguajes y arquitectura':'Languages and architecture','Datos y almacenamiento':'Data and storage','Documentos y multimedia':'Documents and multimedia','Seguridad e identidad':'Security and identity','Automatización y servicios':'Automation and services','Interfaz y experiencia':'Interface and user experience','Otras herramientas':'Other tools'};
const groupIcons:Record<string,typeof FiCode>={'Lenguajes y arquitectura':FiCode,'Datos y almacenamiento':FiDatabase,'Documentos y multimedia':FiFileText,'Seguridad e identidad':FiShield,'Automatización y servicios':FiZap,'Interfaz y experiencia':FiMonitor,'Otras herramientas':FiSettings};
export const Project=({title,subtitle,description,skills,url,isOpen,onDismiss,purpose,features,technologies,note}:ProjectProps)=>{
 const {t,language}=useLanguage();
 const dialog=useRef<HTMLDialogElement>(null),body=useRef<HTMLDivElement>(null),returnFocus=useRef<HTMLElement|null>(null),previousOverflow=useRef('');
 const titleId=useId();const [tab,setTab]=useState<Tab>('overview');const [query,setQuery]=useState('');const [collapsed,setCollapsed]=useState<string[]>([]);
 const tabs:{id:Tab;label:string;Icon:typeof FiCode}[]=[{id:'overview',label:t('Visión general','Overview'),Icon:FiTarget},{id:'workflow',label:t('Cómo funciona','How it works'),Icon:FiActivity},{id:'features',label:t('Módulos','Modules'),Icon:FiGrid},{id:'architecture',label:t('Arquitectura','Architecture'),Icon:FiLayers},{id:'technology',label:t('Tecnologías','Technologies'),Icon:FiCode}];
 const navigate=(id:Tab)=>{setTab(id);setQuery('');body.current?.scrollTo({top:0,behavior:'auto'});};
 useEffect(()=>{
  const node=dialog.current;if(!isOpen||!node||node.open)return;
  setTab('overview');setQuery('');setCollapsed([]);
  returnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
  previousOverflow.current=document.body.style.overflow;
  node.showModal();document.body.style.overflow='hidden';body.current?.scrollTo(0,0);
  return()=>{if(node.open)node.close();document.body.style.overflow=previousOverflow.current;};
 },[isOpen]);
 const onClose=()=>{document.body.style.overflow=previousOverflow.current;returnFocus.current?.focus({preventScroll:true});onDismiss();};
 const groups=groupTechnologies(technologies).map(g=>({...g,names:g.names.filter(n=>n.toLowerCase().includes(query.trim().toLowerCase()))})).filter(g=>g.names.length);
 return <dialog ref={dialog} data-project-identity={projectIdentity(title).slug} className={styles.dialog} aria-labelledby={titleId} onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
 <div className={styles.dialogContent}>
  <header className={styles.dialogHeader}>
   <div className={styles.modalMark}><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" className={styles.markGuide}/><circle cx="50" cy="50" r="46" pathLength="1" className={styles.markTrace}/><circle cx="50" cy="4" r="2.5" className={styles.markDot}/><OrbitSignal cx={50} cy={50} r={46}/></svg><BrandMark name={title} compact/></div>
   <div className={styles.headerIdentity}><span className={styles.dialogEyebrow}>YeferTech / {subtitle}</span><h2 id={titleId}>{title}</h2></div>
   <div className={styles.headerActions}>{url&&<Link className={styles.repoLink} href={url} target="_blank" rel="noopener noreferrer"><span>{t('Repositorio','Repository')}</span><FiArrowUpRight aria-hidden="true"/></Link>}<button type="button" className={styles.close} aria-label={t('Cerrar ficha del proyecto','Close project details')} onClick={()=>dialog.current?.close()}><FiX aria-hidden="true"/></button></div>
  </header>
  <nav className={styles.modalNav} aria-label={t('Secciones del proyecto','Project sections')}>{tabs.map(({id,label,Icon})=><button key={id} type="button" aria-pressed={tab===id} onClick={()=>navigate(id)}><Icon aria-hidden="true"/><span>{label}</span></button>)}</nav>
  <div className={styles.dialogBody} ref={body}>
   <div key={tab} className={styles.tabContent}>
    {tab==='overview'&&<>
     <section className={styles.overview}>
      <div className={styles.overviewCopy}><span className={styles.sectionKicker}>{t('El producto','The product')}</span><h3>{description}</h3><div className={styles.techList}>{skills.map(skill=><span key={skill} className={styles.techItem}><TechnologyIcon name={skill}/>{skill==='IA'?t('IA','AI'):skill}</span>)}</div></div>
      <ProductArtwork name={title}/>
     </section>
     <section className={styles.purpose}><h3><FiTarget aria-hidden="true"/>{t('Propósito','Purpose')}</h3><p>{purpose}</p></section>
     <div className={styles.quickNav}>{tabs.slice(1).map(({id,label,Icon})=><button key={id} type="button" onClick={()=>navigate(id)}><Icon aria-hidden="true"/><span>{label}</span><FiArrowRight aria-hidden="true"/></button>)}</div>
     <ProjectGallery title={title}/>{note&&<p className={styles.note}><FiInfo aria-hidden="true"/>{note}</p>}
    </>}
    {tab==='workflow'&&<ProjectWorkflow name={title}/>}
    {tab==='features'&&<section><ProjectModules name={title}/><div className={styles.originalFeatures}><div className={styles.sectionHead}><div><span className={styles.sectionKicker}>{t('Capacidades','Capabilities')}</span><h3>{t('Qué permite hacer','What it enables')}</h3></div><span className={styles.count}>{features.length} {t('funciones','features')}</span></div><div className={styles.featureGrid}>{features.map((feature,i)=>{const Icon=featureIcon(feature);return <article className={styles.featureCard} key={feature} style={{animationDelay:Math.min(i,8)*45+'ms'}}><div className={styles.featureIcon}><Icon aria-hidden="true"/></div><p>{feature}</p><span className={styles.featureNumber}>{String(i+1).padStart(2,'0')}</span></article>})}</div></div></section>}
    {tab==='architecture'&&<CaseStudy name={title}/>}
    {tab==='technology'&&<section><div className={styles.sectionHead}><div><span className={styles.sectionKicker}>{t('Stack tecnológico','Technology stack')}</span><h3>{t('Herramientas del proyecto','Project technologies')}</h3></div><span className={styles.count}>{technologies.length} {t('tecnologías','technologies')}</span></div><div className={styles.techSearch}><FiSearch aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Buscar tecnología…','Search technologies…')} aria-label={t('Buscar tecnología','Search technology')}/></div><div className={styles.techGroups}>{groups.map((group,i)=>{const Icon=groupIcons[group.label]??FiCode;const expanded=!!query.trim()||!collapsed.includes(group.label);return <section key={group.label} className={styles.techGroup} style={{animationDelay:Math.min(i,8)*35+'ms'}}><button type="button" className={styles.groupToggle} aria-expanded={expanded} disabled={!!query.trim()} onClick={()=>setCollapsed(v=>v.includes(group.label)?v.filter(x=>x!==group.label):[...v,group.label])}><Icon aria-hidden="true"/><span>{language==='en'?groupLabels[group.label]??group.label:group.label}</span><small>{group.names.length}</small><FiChevronDown className={styles.chevron} aria-hidden="true"/></button>{expanded&&<div className={styles.techList}>{group.names.map(tech=><span key={tech} className={styles.techItem}><TechnologyIcon name={tech}/><span>{tech}</span></span>)}</div>}</section>})}{!groups.length&&<p role="status">{t('No se encontraron tecnologías.','No technologies found.')}</p>}</div></section>}
   </div>
  </div>
 </div>
 </dialog>;
};
