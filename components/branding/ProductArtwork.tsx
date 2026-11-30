import {BrandMark} from './BrandMarks';
import {projectIdentity} from './projectIdentity';
import {SignalTrace,OrbitSignal} from '@/components/motion/MotionPrimitives';
import styles from './ProductArtwork.module.css';
const motifs:Record<string,string[]>={
 gobernux:['M12 76L48 49L84 76','M22 82V108M48 82V108M74 82V108M12 115H84','M136 130H208M136 146H193M136 162H201'],
 ventanix:['M12 30H78V72H12Z','M12 30L45 53L78 30','M140 144H207V191H140Z','M150 156H197M150 168H190M150 180H185'],
 terrux:['M10 52C35 12 68 22 89 48','M9 64C36 25 66 35 85 61','M131 171C159 140 185 148 211 176','M136 184C160 157 186 162 210 190'],
 nexus:['M24 32L69 57L31 86L24 32M69 57L89 25','M142 164L183 139L206 179L142 164M183 139L193 111'],
 iris:['M13 49H37L48 24L62 77L74 49H88','M132 165H151L163 140L177 190L190 165H208'],
 inventux:['M13 32L48 15L83 32L48 50Z','M13 32V73L48 91L83 73V32M48 50V91','M143 155H208M143 164H208M143 178H208M143 190H208'],
 sedeux:['M22 20H60L79 39V82H22Z','M60 20V39H79M32 52H67M32 64H60','M137 177H180V139M166 153L180 139L194 153'],
 'don-civico':['M14 30H26V18H62V30H74V66H62V78H26V66H14Z','M146 145H158V133H194V145H206V181H194V193H158V181H146Z'],
 umbral:['M12 90V68H36V48H60V28H84','M138 194V172H162V150H186V128H208','M72 28H84V40']
};
export function ProductArtwork({name}:{name:string}){
 const paths=motifs[projectIdentity(name).slug]??motifs.ventanix;
 return <div className={styles.art} aria-hidden="true"><svg viewBox="0 0 220 220" fill="none"><g className={styles.grid}>{[30,70,110,150,190].map(n=><path key={n} d={`M${n} 12V208M12 ${n}H208`}/>)}</g><circle cx="110" cy="110" r="78" className={styles.orbit}/><circle cx="110" cy="110" r="94" className={styles.orbit}/><OrbitSignal cx={110} cy={110} r={94}/>{paths.map((d,i)=><g key={d}><path d={d} className={styles.ghost}/><path d={d} pathLength="1" className={styles.trace} style={{animationDelay:i*65+'ms'}}/></g>)}<SignalTrace d="M8 110H30L48 92" delay={400}/><SignalTrace d="M212 110H190L172 128" delay={1900}/></svg><BrandMark name={name}/></div>;
}
