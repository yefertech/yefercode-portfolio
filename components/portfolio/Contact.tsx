'use client';
import {useLanguage} from '@/components/language/LanguageProvider';
import {YeferTechMark} from '@/components/branding/BrandMarks';
import {SignalTrace,OrbitSignal} from '@/components/motion/MotionPrimitives';
import {FiGithub,FiLinkedin,FiArrowUpRight,FiCode,FiShield,FiGlobe,FiZap} from 'react-icons/fi';
import {contactLinks} from './contactLinks';
import styles from './Contact.module.css';
const paths=['M42 52H109L151 94H181','M378 52H311L269 94H239','M42 218H109L151 176H181','M378 218H311L269 176H239'];
export function Contact(){
 const {t}=useLanguage();
 const areas=[{Icon:FiCode,label:t('Software','Software')},{Icon:FiShield,label:t('Seguridad','Security')},{Icon:FiGlobe,label:'GovTech'},{Icon:FiZap,label:t('Automatización','Automation')}];
 const links=[{Icon:FiLinkedin,name:'LinkedIn',text:t('Conversemos sobre proyectos y colaboración.','Let’s talk about projects and collaboration.'),url:contactLinks.linkedin},{Icon:FiGithub,name:'GitHub',text:t('Explora mi trabajo y actividad de desarrollo.','Explore my work and development activity.'),url:contactLinks.github}];
 return <section id="contacto" className={styles.section} aria-labelledby="contact-title"><div className={styles.container}>
 <div className={styles.panel} data-story="contact">
 <div className={styles.copy}><span className={styles.eyebrow}><span aria-hidden="true"/> {t('Contacto profesional','Professional contact')}</span>
 <h2 id="contact-title">{t('Construyamos algo','Let’s build something')} <em>{t('juntos.','together.')}</em></h2>
 <p>{t('Conectemos ideas, ingeniería y tecnología para crear soluciones que aporten valor real.','Let’s connect ideas, engineering and technology to create solutions that deliver real value.')}</p>
 <div className={styles.links}>{links.map(({Icon,name,text,url})=><a key={name} href={url} target="_blank" rel="noopener noreferrer" className={styles.link}><span className={styles.linkIcon}><Icon aria-hidden="true"/></span><span className={styles.linkText}><strong>{name}</strong><small>{text}</small></span><FiArrowUpRight className={styles.arrow} aria-hidden="true"/></a>)}</div>
 </div>
 <div className={styles.visual} aria-hidden="true"><svg viewBox="0 0 420 270" fill="none" className={styles.diagram}>
 <g className={styles.grid}>{Array.from({length:10},(_,i)=><path key={'v'+i} d={`M${30+i*40} 8V262`}/>)}{Array.from({length:7},(_,i)=><path key={'h'+i} d={`M8 ${15+i*40}H412`}/>)}</g>
 <circle cx="210" cy="135" r="72" className={styles.guide}/><circle cx="210" cy="135" r="92" className={styles.guideOuter}/><circle cx="210" cy="135" r="92" pathLength="1" className={styles.ring}/>
 {paths.map((d,i)=><g key={d}><path d={d} className={styles.ghost}/><path d={d} pathLength="1" className={styles.trace} style={{animationDelay:i*100+'ms'}}/><SignalTrace d={d} delay={i*820}/></g>)}
 <OrbitSignal cx={210} cy={135} r={92}/><g fill="var(--c-yellow-200)">{[[109,52],[311,52],[109,218],[311,218]].map(([x,y])=><circle key={x+','+y} cx={x} cy={y} r="3"/>)}</g></svg>
 <div className={styles.core}><YeferTechMark/><span>YeferTech</span></div>
 {areas.map(({Icon,label},i)=><div key={label} className={styles.node} data-position={i}><Icon/><span>{label}</span></div>)}
 </div></div>
 <div className={styles.signature}><span>{t('Código','Code')}</span><i/><span>{t('Seguridad','Security')}</span><i/><span>{t('Innovación','Innovation')}</span></div>
 </div></section>;
}
