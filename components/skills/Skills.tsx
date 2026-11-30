'use client';
import { useState } from 'react';
import { useLanguage } from '@/components/language/LanguageProvider';
import { Title } from '@/components/ui/title/Title';
import { TechnologyIcon } from '@/components/projects/project/TechnologyIcon';
import { BrandMark } from '@/components/branding/BrandMarks';
import { projects } from '@/components/projects/projectCatalog';
import { evidence, skillGroups, englishLabels } from './skillCatalog';
import styles from './Skills.module.css';
const aliases:Record<string,string[]>={'Playwright':['Playwright Core'],'CSS':['CSS Modules'],'JavaScript':['JavaScript'],'Node.js':['Node.js']};
const documented=(name:string)=>projects.filter(p=>p.technologies.some(v=>v===name||(aliases[name]??[]).includes(v))).map(p=>p.title);
export const Skills=()=>{
 const {t,language}=useLanguage();const [category,setCategory]=useState('all');const [mode,setMode]=useState('all');const [query,setQuery]=useState('');const [selected,setSelected]=useState('Next.js');
 const label=(name:string)=>language==='en'?englishLabels[name]??name:name;
 const confirmed=evidence[selected]??[];
 const declared=documented(selected).filter(name=>!confirmed.includes(name));
 const matches=(name:string)=> (mode==='all'||(mode==='verified'?!!evidence[name]?.length:!evidence[name]?.length)) && (!query.trim()||(name+' '+label(name)).toLowerCase().includes(query.trim().toLowerCase()));
 const shown=skillGroups.filter(g=>category==='all'||g.id===category).map(g=>({...g,items:g.items.filter(matches)})).filter(g=>g.items.length);
 const openProject=(name:string)=>window.dispatchEvent(new CustomEvent('yefertech:open-project',{detail:name}));
 const choose=(name:string)=>{setSelected(name);};
 return <section id="habilidades" className={styles.skills}><div className={styles.skills__container}><Title smallTitle={t('Stack tecnológico','Technology stack')} title={t('Habilidades','Skills')}/>
 <p className={styles.intro}>{t('Explora las herramientas por área y descubre su relación con los proyectos del ecosistema.','Explore tools by area and discover their connection to ecosystem projects.')}</p>
 <div className={styles.controls}><div className={styles.filters} role="group" aria-label={t('Áreas','Areas')}>{[['all',t('Todas','All')],...skillGroups.map(g=>[g.id,t(g.title,g.en)])].map(([id,title])=><button key={id} type="button" aria-pressed={category===id} onClick={()=>setCategory(id)}>{title}</button>)}</div><div className={styles.searchRow}><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Buscar tecnología…','Search technologies…')} aria-label={t('Buscar tecnología','Search technologies')}/><select value={mode} onChange={e=>setMode(e.target.value)} aria-label={t('Tipo de evidencia','Evidence type')}><option value="all">{t('Todo el stack','Entire stack')}</option><option value="verified">{t('Tecnologías de proyectos','Project technologies')}</option><option value="other">{t('Otros conocimientos','Other skills')}</option></select></div></div>
 <div className={styles.workspace}><div className={styles.groups}>{shown.map(g=><article key={g.id} className={styles.group} data-story="skill-category"><header className={styles.groupHeader}><svg viewBox="0 0 128 128" aria-hidden="true" className={styles.graphic} fill="none"><circle cx="64" cy="64" r="60" className={styles.guide}/>{g.paths.map(d=><g key={d}><path d={d} className={styles.ghost}/><path d={d} className={styles.trace} pathLength="1"/></g>)}<circle cx="64" cy="4" r="2.5" className={styles.dot}/><circle cx="124" cy="64" r="2.5" className={styles.dot}/></svg><div><h3>{t(g.title,g.en)}</h3><p>{t(g.description,g.descriptionEn)}</p></div></header><div className={styles.chips}>{g.items.map((name,i)=><button key={name} type="button" aria-pressed={selected===name} onClick={()=>choose(name)} className={styles.chip} style={{transitionDelay:Math.min(i,12)*12+'ms'}}><TechnologyIcon name={name}/><span>{label(name)}</span></button>)}</div></article>)}{!shown.length&&<p role="status">{t('No se encontraron tecnologías.','No technologies found.')}</p>}</div>
 <aside className={styles.inspector} aria-label={t('Tecnología seleccionada','Selected technology')}><div className={styles.inspectorInner}><div className={styles.eyebrow}>{t('Conexión tecnológica','Technology connection')}</div><div className={styles.selected} key={selected}><TechnologyIcon name={selected}/><h3>{label(selected)}</h3></div><div aria-live="polite"><p className={styles.status}>{confirmed.length?t('Tecnología presente en','Technology featured in'):declared.length?t('Proyectos relacionados','Related projects'):t('Conocimiento complementario','Complementary skill')}</p><div className={styles.network} key={selected}>{confirmed.map((name,i)=><div key={name} className={styles.branch}><svg viewBox="0 0 24 44" aria-hidden="true"><path d="M12 0V22H24" pathLength="1" style={{animationDelay:i*65+'ms'}}/></svg><button type="button" onClick={()=>openProject(name)} aria-haspopup="dialog"><BrandMark name={name} compact/><span>{name}</span></button></div>)}</div>{declared.length>0&&<div className={styles.declared}><p>{t('También relacionado con','Also related to')}</p>{declared.map(name=><button key={name} type="button" onClick={()=>openProject(name)} aria-haspopup="dialog">{name}</button>)}</div>}</div></div></aside></div>
 </div></section>;
};
