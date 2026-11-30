'use client';
import {useEffect,useState} from 'react';
import {useLanguage} from '@/components/language/LanguageProvider';
import {BrandMark} from '@/components/branding/BrandMarks';
import {FiFileText,FiDatabase,FiCheckCircle,FiDollarSign,FiBarChart,FiFolder,FiUsers,FiClock,FiShield,FiMonitor,FiSearch,FiGlobe,FiBookOpen,FiPlay,FiPause,FiRotateCcw,FiChevronLeft,FiChevronRight,FiArrowRight,FiTarget} from 'react-icons/fi';
import {workflows,type Entry} from './projectWorkflows';
import styles from './ProjectWorkflow.module.css';

const icons:Record<string,typeof FiFileText>={file:FiFileText,database:FiDatabase,check:FiCheckCircle,money:FiDollarSign,chart:FiBarChart,folder:FiFolder,users:FiUsers,clock:FiClock,shield:FiShield,monitor:FiMonitor,search:FiSearch,globe:FiGlobe,book:FiBookOpen};
function EntryIcon({entry}:{entry:Entry}){const Icon=icons[entry[4]]??FiFileText;return <Icon aria-hidden="true"/>;}
const linear=[[10,50],[30,50],[50,50],[70,50],[90,50]];
const branch=[[10,50],[30,25],[50,50],[70,75],[90,50]];
const hub=[[10,50],[31,24],[50,50],[69,24],[90,50]];
const cycle=[[50,13],[86,37],[72,83],[28,83],[14,37]];
function edge(a:number[],b:number[]){return 'M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1];}
export function ProjectWorkflow({name}:{name:string}){
 const {t,language}=useLanguage();const item=workflows[name];const [step,setStep]=useState(0);const [playing,setPlaying]=useState(false);const [reduced,setReduced]=useState(false);
 useEffect(()=>{if(!playing||!item)return;const timer=window.setInterval(()=>{if(!document.hidden)setStep(v=>(v+1)%item.steps.length);},2400);return()=>window.clearInterval(timer);},[playing,item]);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>{setReduced(media.matches);if(media.matches)setPlaying(false);};sync();media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync);},[]);
 if(!item)return null;
 const points=item.kind==='cycle'?cycle:item.kind==='branch'?branch:item.kind==='hub'?hub:linear;
 const current=item.steps[step];const label=(e:Entry)=>language==='en'?e[1]:e[0];const desc=(e:Entry)=>language==='en'?e[3]:e[2];const select=(n:number)=>{setPlaying(false);setStep(n);};
 const topology=item.kind==='cycle'?t('Ciclo de trabajo','Work cycle'):item.kind==='branch'?t('Flujo de análisis','Analysis flow'):item.kind==='hub'?t('Recorrido entre módulos','Cross-module workflow'):t('Flujo secuencial','Sequential workflow');
 return <section className={styles.workflow}><header className={styles.head}><div><span className={styles.kicker}>{topology}</span><h3>{t('Cómo funciona','How it works')}</h3></div><span className={styles.counter}>{step+1} / {item.steps.length}</span></header>
 <div className={styles.scenario}><FiTarget aria-hidden="true"/><div><strong>{t('Escenario de uso','Use scenario')}</strong><p>{item.scenario[language==='en'?1:0]}</p></div></div>
 <div className={styles.stage} data-kind={item.kind} data-playing={playing}>
 <svg className={styles.connections} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
 <g className={styles.grid}>{[10,30,50,70,90].map(n=><path key={n} d={`M${n} 0V100M0 ${n}H100`}/>)}</g>
 {item.kind==='cycle'&&<ellipse cx="50" cy="50" rx="36" ry="36" className={styles.guide}/>}
 {points.map((point,i)=>{if(i===points.length-1&&item.kind!=='cycle')return null;const next=(i+1)%points.length;const d=edge(point,points[next]);return <g key={i}><path d={d} className={styles.edge}/><path d={d} pathLength="1" className={styles.activeEdge} data-active={i===step}/>{i===step&&<path key={step} d={d} pathLength="1" className={styles.pulse}/>}</g>})}
 </svg>
 {item.kind==='cycle'&&<div className={styles.cycleCore}><BrandMark name={name} compact/></div>}
 {item.steps.map((entry,i)=><button key={entry[0]} type="button" className={styles.step} style={{left:points[i][0]+'%',top:points[i][1]+'%'}} aria-pressed={i===step} onClick={()=>select(i)}><span className={styles.stepGlyph}><EntryIcon entry={entry}/><small>{i+1}</small></span><span className={styles.stepName}>{label(entry)}</span></button>)}
 </div>
 <div className={styles.controls}><button type="button" disabled={step===0} onClick={()=>select(step-1)} aria-label={t('Paso anterior','Previous step')}><FiChevronLeft/></button><button type="button" disabled={reduced} onClick={()=>setPlaying(v=>!v)} aria-pressed={playing}>{playing?<FiPause/>:<FiPlay/>}{playing?t('Pausar','Pause'):t('Reproducir recorrido','Play walkthrough')}</button><button type="button" disabled={step===item.steps.length-1} onClick={()=>select(step+1)} aria-label={t('Paso siguiente','Next step')}><FiChevronRight/></button><button type="button" onClick={()=>select(0)} aria-label={t('Reiniciar recorrido','Restart walkthrough')}><FiRotateCcw/></button></div>
 <article className={styles.detail} key={step} aria-live={playing?'off':'polite'}><span className={styles.detailGlyph}><EntryIcon entry={current}/></span><div><span className={styles.kicker}>{t('Paso','Step')} {String(step+1).padStart(2,'0')}</span><h4>{label(current)}</h4><p>{desc(current)}</p></div></article>
 <details className={styles.allSteps}><summary>{t('Leer todos los pasos','Read all steps')}</summary><ol>{item.steps.map(e=><li key={e[0]}><strong>{label(e)}</strong><p>{desc(e)}</p></li>)}</ol></details>
 <div className={styles.result}><FiCheckCircle aria-hidden="true"/><div><strong>{t('Resultado del recorrido','Workflow outcome')}</strong><p>{item.value[language==='en'?1:0]}</p></div></div>
 </section>;
}
export function ProjectModules({name}:{name:string}){
 const {t,language}=useLanguage();const item=workflows[name];const [selected,setSelected]=useState(0);if(!item)return null;
 const entry=item.modules[selected];const label=(e:Entry)=>language==='en'?e[1]:e[0];const desc=(e:Entry)=>language==='en'?e[3]:e[2];
 const positions=item.modules.map((_,i)=>{const angle=-Math.PI/2+i*2*Math.PI/item.modules.length;return [50+36*Math.cos(angle),50+36*Math.sin(angle)];});
 return <section className={styles.workflow}><header className={styles.head}><div><span className={styles.kicker}>{t('Mapa funcional','Functional map')}</span><h3>{t('Módulos del sistema','System modules')}</h3></div><span className={styles.counter}>{item.modules.length} {t('áreas','areas')}</span></header><p>{t('Selecciona un módulo para explorar qué hace y cómo aporta al producto.','Select a module to explore its purpose and contribution to the product.')}</p>
 <div className={styles.moduleLayout}><div className={styles.moduleMap}><svg viewBox="0 0 100 100" className={styles.connections} aria-hidden="true"><circle cx="50" cy="50" r="36" className={styles.guide}/>{positions.map((p,i)=><g key={i}><path d={edge([50,50],p)} className={styles.edge}/>{selected===i&&<><path d={edge([50,50],p)} className={styles.activeEdge} data-active="true"/><path key={selected} d={edge([50,50],p)} pathLength="1" className={styles.pulse}/></>}</g>)}</svg><div className={styles.moduleCore}><BrandMark name={name} compact/></div>{item.modules.map((e,i)=><button key={e[0]} className={styles.moduleNode} type="button" style={{left:positions[i][0]+'%',top:positions[i][1]+'%'}} aria-pressed={selected===i} aria-label={label(e)} onClick={()=>setSelected(i)}><EntryIcon entry={e}/><span>{String(i+1).padStart(2,'0')}</span></button>)}</div>
 <div className={styles.moduleList}>{item.modules.map((e,i)=><button key={e[0]} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}><EntryIcon entry={e}/><span>{label(e)}</span><FiArrowRight aria-hidden="true"/></button>)}</div></div>
 <article key={selected} className={styles.detail} aria-live="polite"><span className={styles.detailGlyph}><EntryIcon entry={entry}/></span><div><span className={styles.kicker}>{t('Módulo','Module')} {String(selected+1).padStart(2,'0')}</span><h4>{label(entry)}</h4><p>{desc(entry)}</p></div></article>
 <details className={styles.allSteps}><summary>{t('Leer todos los módulos','Read all modules')}</summary><div className={styles.moduleCards}>{item.modules.map((e,i)=><article key={e[0]}><span className={styles.cardIcon}><EntryIcon entry={e}/></span><div><h4>{label(e)}</h4><p>{desc(e)}</p></div><small>{String(i+1).padStart(2,'0')}</small></article>)}</div></details>
 </section>;
}
