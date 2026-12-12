import { FiShield, FiZap, FiCode, FiGlobe, FiTool, FiMonitor, FiDatabase, FiLink } from 'react-icons/fi';
import { SiNextdotjs, SiVuedotjs } from 'react-icons/si';
import type { IconType } from 'react-icons';
import styles from './Work.module.css';

interface WorkProps {
  date: string;
  title: string;
  description: string;
  skills: string[];
  lastChild?: boolean;
  kind?: number;
  index?: number;
}

const drawings = [
  ['M22 46L64 22L106 46Z','M24 50H104M32 55V94M53 55V94M75 55V94M96 55V94M24 99H104M17 106H111','M64 22V12H115V34M115 34L122 41','M17 78H7V117H45'],
  ['M18 23H110Q116 23 116 29V94Q116 100 110 100H18Q12 100 12 94V29Q12 23 18 23Z','M12 40H116','M45 53L29 66L45 79M83 53L99 66L83 79M71 51L57 81','M47 109H81M64 100V109'],
  ['M15 25H97Q103 25 103 31V84H9V31Q9 25 15 25Z','M9 72H103M40 96H72M56 84V96','M85 51L108 43L126 51V72Q126 89 106 102Q85 89 85 72Z','M95 72L104 81L116 63']
];
function WorkGraphic({kind}:{kind:number}){
 const paths=drawings[kind]??drawings[0];
 return <svg className={styles.graphic} viewBox="0 0 136 132" fill="none" aria-hidden="true">
  <g className={styles.grid}>{[16,42,68,94,120].map(v=><path key={v} d={`M${v} 8V124M8 ${v}H128`}/>)}</g>
  <circle cx="68" cy="66" r="59" className={styles.guide}/>
  <g className={styles.drawing}>{paths.map((d,i)=><g key={d}><path d={d} className={styles.ghost}/><path d={d} pathLength="1" className={styles.trace} style={{transitionDelay:i*25+'ms'}}/></g>)}</g>
  <g className={styles.terminals}>{[[8,16],[128,120],[68,8]].map(([x,y])=><circle key={x+','+y} cx={x} cy={y} r="2.6"/>)}</g>
 </svg>;
}
const skillIcons: Record<string, IconType> = {
 'GovTech': FiGlobe, 'Ciberseguridad': FiShield, 'Cybersecurity': FiShield,
 'Automatización': FiZap, 'Automation': FiZap, 'Full-stack': FiCode,
 'Next JS': SiNextdotjs, 'Vue JS': SiVuedotjs, 'Express': FiCode, 'REST API': FiLink,
 'Mantenimiento de equipos': FiMonitor, 'Equipment maintenance': FiMonitor,
 'Soporte en seguridad de datos': FiDatabase, 'Data security support': FiDatabase,
 'Reparación de dispositivos': FiTool, 'Device repair': FiTool
};
function SkillIcon({skill}:{skill:string}){
 const Icon=skillIcons[skill]??FiCode;
 return <Icon className={styles.skillIcon} aria-hidden="true" focusable="false"/>;
}
export const Work = ({ date, description, skills, title, lastChild = false, kind=0, index=kind }: WorkProps) => {
  return <article data-story="experience" className={styles.work} data-last={lastChild?'true':undefined}>
    <div className={styles.rail} aria-hidden="true"><span className={styles.railTrack}/><span className={styles.railFill}/><span className={styles.node}><i/></span></div>
    <div className={styles.period}><span className={styles.number} aria-hidden="true">{String(index+1).padStart(2,'0')}</span><p>{date}</p><WorkGraphic kind={kind}/></div>
    <div className={styles.content}>
      <svg className={styles.corner} viewBox="0 0 90 32" fill="none" aria-hidden="true"><path d="M0 30H24L41 13H63L74 2H90" pathLength="1"/><circle cx="41" cy="13" r="2"/><circle cx="74" cy="2" r="2"/></svg>
      <h3>{title}</h3><p>{description}</p>
      <div className={styles.skills}>{skills.map((skill,index)=><span key={skill} style={{transitionDelay:index*25+'ms'}}><SkillIcon skill={skill}/>{skill}</span>)}</div>
    </div>
  </article>;
};
