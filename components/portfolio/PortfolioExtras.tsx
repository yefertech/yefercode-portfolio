'use client';
import { useEffect,useState } from 'react';
import { useLanguage } from '@/components/language/LanguageProvider';
import { FiArrowUp,FiDownload } from 'react-icons/fi';
import { ExpertiseGraphic } from '@/components/motion/ExpertiseGraphic';
import { Title } from '@/components';
import styles from './PortfolioExtras.module.css';
export function Specializations(){
 const {t}=useLanguage();
 const areas=[{title:t('Ingeniería de software','Software engineering'),description:t('Arquitectura, aplicaciones full-stack y diseño de productos digitales.','Architecture, full-stack applications and digital product design.')},{title:t('Ciberseguridad','Cybersecurity'),description:t('Seguridad de la información, prevención y preparación ante incidentes.','Information security, prevention and incident preparedness.')},{title:'GovTech',description:t('Digitalización y modernización de la gestión pública.','Digitization and modernization of public administration.')},{title:t('Automatización e IA','Automation and AI'),description:t('Integraciones, procesamiento documental y automatización de procesos.','Integrations, document processing and process automation.')}];
 return <section className={styles.section} id="especialidades"><div className={styles.container}><Title title={t('Áreas de especialización','Areas of expertise')} smallTitle={t('Enfoque profesional','Professional focus')}/><div className={styles.grid}>{areas.map(({title,description},index)=><article data-story="area" className={styles.area} key={title}><ExpertiseGraphic kind={index}/><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>;
}
export { PublicActivity } from './PublicActivity';
export { Contact } from './Contact';
export function PortfolioUtilities(){const {t}=useLanguage();const [visible,setVisible]=useState(false);const [install,setInstall]=useState<(Event & {prompt:()=>Promise<void>})|null>(null);useEffect(()=>{const scroll=()=>setVisible(window.scrollY>700);scroll();const capture=(e:Event)=>{e.preventDefault();setInstall(e as Event & {prompt:()=>Promise<void>});};window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('beforeinstallprompt',capture);if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});return()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('beforeinstallprompt',capture);};},[]);return <div className={styles.utilities}>{install&&<button onClick={()=>{void install.prompt();setInstall(null);}}><FiDownload/> {t('Instalar','Install')}</button>}{visible&&<a href="#inicio" aria-label={t('Volver al inicio','Back to top')}><FiArrowUp/></a>}</div>;}
