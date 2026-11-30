'use client';
import {useEffect,useId,useState} from 'react';
import {FiGithub,FiCode,FiGitBranch,FiActivity,FiStar,FiArrowUpRight} from 'react-icons/fi';
import {useLanguage} from '@/components/language/LanguageProvider';
import {Title} from '@/components';
import styles from './PublicActivity.module.css';
import layout from './PortfolioExtras.module.css';
type Repo={name:string;language:string|null;stargazers_count:number;fork:boolean};
type GithubEvent={created_at:string};
type Snapshot={repos:Repo[];events:GithubEvent[];days:string[];limited:boolean;repoLimited:boolean};
const x=(i:number)=>36+i*568/29;
export function PublicActivity(){
 const {t,language}=useLanguage();const id=useId().replace(/:/g,'');const [data,setData]=useState<Snapshot|null>(null);const [failed,setFailed]=useState(false);const [selected,setSelected]=useState<number|null>(null);
 useEffect(()=>{
  const ctrl=new AbortController();
  Promise.all([fetch('https://api.github.com/users/yefertech/repos?type=owner&per_page=100',{signal:ctrl.signal}),fetch('https://api.github.com/users/yefertech/events/public?per_page=100',{signal:ctrl.signal})]).then(async responses=>{
   if(responses.some(r=>!r.ok))throw Error('GitHub unavailable');
   const [repos,events]=await Promise.all(responses.map(r=>r.json())) as [Repo[],GithubEvent[]];
   if(!Array.isArray(repos)||!Array.isArray(events))throw Error('Invalid response');
   const now=new Date();const days=Array.from({length:30},(_,i)=>{const date=new Date(now);date.setUTCDate(date.getUTCDate()-29+i);return date.toISOString().slice(0,10);});
   if(!ctrl.signal.aborted)setData({repos:repos.filter(r=>!r.fork&&r.name!=='yefertech'),events,days,limited:events.length===100,repoLimited:repos.length===100});
  }).catch(()=>{if(!ctrl.signal.aborted)setFailed(true);});
  return()=>ctrl.abort();
 },[]);
 const counts=data?.days.map(day=>data.events.filter(e=>e.created_at.slice(0,10)===day).length)??[];
 const languages=Array.from(new Set(data?.repos.map(r=>r.language).filter((v):v is string=>!!v)??[])).sort();
 const peak=Math.max(0,...counts);const ceiling=Math.max(4,Math.ceil(peak/4)*4);const y=(n:number)=>174-n/ceiling*140;
 const line=counts.map((n,i)=>(i?'L':'M')+x(i)+' '+y(n)).join(' ');
 const area=line+' L604 174 L36 174 Z';
 const total=counts.reduce((a,b)=>a+b,0);
 const current=selected??29;
 const dateLabel=(day:string)=>new Date(day+'T12:00:00Z').toLocaleDateString(language==='en'?'en-US':'es-CO',{month:'short',day:'numeric',timeZone:'UTC'});
 const metrics=[{Icon:FiGitBranch,value:data?.repos.length,label:t('Repositorios públicos propios','Public owned repositories')},{Icon:FiCode,value:languages.length,label:t('Lenguajes principales','Primary languages')},{Icon:FiActivity,value:counts.filter(n=>n>0).length,label:t('Días activos registrados','Recorded active days')},{Icon:FiStar,value:data?.repos.reduce((n,r)=>n+r.stargazers_count,0),label:t('Estrellas públicas','Public stars')}];
 return <section className={layout.section} id="actividad"><div className={layout.container}><Title title={t('Actividad de desarrollo','Development activity')} smallTitle="GitHub"/>
 <div className={styles.panel}>
 <div className={styles.header}><div className={styles.identity}><FiGithub/><div><strong>YeferTech</strong><small>{t('Actividad pública de GitHub','Public GitHub activity')}</small></div></div><a className={styles.profile} href="https://github.com/yefertech" target="_blank" rel="noopener noreferrer">{t('Ver perfil','View profile')} <FiArrowUpRight/></a></div>
 {data?<><div className={styles.metrics}>{metrics.map(({Icon,value,label})=><div key={label} className={styles.metric} data-story="activity-metric"><Icon aria-hidden="true"/><strong>{value}{data.repoLimited&&label===metrics[0].label?'+':''}</strong><span>{label}</span></div>)}</div>
 <div className={styles.graph} data-story="activity-graph"><div className={styles.graphHead}><div><h3>{t('Señal de desarrollo','Development signal')}</h3><p>{t('Eventos públicos disponibles · últimos 30 días (UTC)','Available public events · last 30 days (UTC)')}</p></div><div className={styles.signal}><strong>{total}</strong><span>{t('eventos registrados','recorded events')}</span></div></div>
 <svg className={styles.chart} viewBox="0 0 640 210" role="img" aria-label={t('Gráfico de eventos públicos por día','Public events by day')}><defs><linearGradient id={id+'line'}><stop stopColor="#0964DC"/><stop offset="1" stopColor="#00B5E1"/></linearGradient><linearGradient id={id+'area'} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1680E8" stopOpacity=".25"/><stop offset="1" stopColor="#1680E8" stopOpacity="0"/></linearGradient></defs>
 {[0,1,2,3,4].map(i=><g key={i}><path className={styles.gridLine} d={`M36 ${y(i*ceiling/4)}H604`}/><text x="27" y={y(i*ceiling/4)+4} textAnchor="end" className={styles.axis}>{i*ceiling/4}</text></g>)}
 <path d={area} fill={'url(#'+id+'area)'} className={styles.areaFill}/><path d={line} pathLength="1" className={styles.line} stroke={'url(#'+id+'line)'}/>
 {counts.map((n,i)=><g key={data.days[i]}><circle cx={x(i)} cy={y(n)} r={n?3.6:1.8} className={styles.dot}/>{n>0&&<circle cx={x(i)} cy={y(n)} r="7" className={styles.pulse}/>}<rect x={x(i)-9} y="24" width="18" height="150" fill="transparent" onPointerEnter={()=>setSelected(i)} onClick={()=>setSelected(i)}><title>{data.days[i]+': '+n}</title></rect></g>)}
 {[0,7,14,21,29].map(i=><text key={i} x={x(i)} y="197" textAnchor="middle" className={styles.axis}>{dateLabel(data.days[i])}</text>)}
 <path d={`M${x(current)} 27V174`} className={styles.cursor}/><circle cx={x(current)} cy={y(counts[current])} r="5" className={styles.current}/></svg>
 <div className={styles.readout}><label htmlFor={id+'day'}>{dateLabel(data.days[current])} · <strong>{counts[current]} {t('eventos registrados','recorded events')}</strong></label><input id={id+'day'} type="range" min="0" max="29" value={current} onChange={e=>setSelected(Number(e.target.value))} aria-label={t('Consultar día de actividad','Inspect activity day')}/><span>{t('Máximo diario registrado','Recorded daily peak')}: <strong>{peak}</strong></span></div>
 <p className={styles.caption}>{t('Datos de los últimos 100 eventos disponibles en la API pública; un cero indica que no se recuperaron eventos ese día, no ausencia demostrada de actividad. No equivale al calendario de contribuciones.','Data from the latest 100 events available in the public API; zero means no events were retrieved for that day, not proven inactivity. This is not the contribution calendar.')}{data.repoLimited?' '+t('Las métricas de repositorios corresponden a la primera página de resultados.','Repository metrics cover the first page of results.'):''}</p></div>
 <div className={styles.stack} data-story="activity-stack"><div><h3>{t('Lenguajes detectados','Detected languages')}</h3><p>{t('Lenguajes principales de los repositorios públicos consultados.','Primary languages of the public repositories retrieved.')}</p></div><div className={styles.chips}>{languages.map((lang,i)=><span key={lang} style={{animationDelay:i*35+'ms'}}><i/>{lang}</span>)}</div></div></>:<p className={styles.status} role="status">{failed?t('No fue posible consultar GitHub. Puedes visitar el perfil público.','GitHub is unavailable. You can visit the public profile.'):t('Consultando actividad pública…','Loading public activity…')}</p>}
 </div></div></section>;
}
