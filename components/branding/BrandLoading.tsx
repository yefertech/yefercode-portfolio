import {YeferTechMark} from './BrandMarks';
import styles from './BrandLoading.module.css';

export function BrandLoading({language='es'}:{language?:'es'|'en'}){
 const english=language==='en';
 return <div className={styles.shell} lang={language}>
  <div className={styles.content} role="status">
   <div className={styles.art} aria-hidden="true">
    <svg viewBox="0 0 240 240" fill="none" className={styles.diagram}>
     <g className={styles.grid}>{[24,56,88,120,152,184,216].map(n=><path key={n} d={`M${n} 12V228M12 ${n}H228`}/>)}</g>
     <circle cx="120" cy="120" r="98" className={styles.guide}/>
     <circle cx="120" cy="120" r="76" className={styles.track}/>
     <circle cx="120" cy="120" r="76" pathLength="1" className={styles.ring}/>
     <g className={styles.traces}>{['M8 36H48L72 60','M232 36H192L168 60','M8 204H48L72 180','M232 204H192L168 180'].map((d,i)=><g key={d}><path d={d} className={styles.ghost}/><path d={d} pathLength="1" className={styles.trace} style={{animationDelay:i*45+'ms'}}/></g>)}</g>
     <g className={styles.terminals}>{[[8,36],[232,36],[8,204],[232,204]].map(([x,y])=><circle key={x+','+y} cx={x} cy={y} r="2.5"/>)}</g>
     <g className={styles.orbit}><circle cx="196" cy="120" r="3.5"/><circle cx="196" cy="120" r="8" className={styles.halo}/></g>
    </svg>
    <div className={styles.mark}><YeferTechMark/></div>
   </div>
   <strong className={styles.name}>YeferTech</strong>
   <p className={styles.tagline}>{english?'Code · Security · Innovation':'Código · Seguridad · Innovación'}</p>
   <span className={styles.status}>{english?'Loading portfolio…':'Cargando portafolio…'}</span>
  </div>
 </div>;
}
