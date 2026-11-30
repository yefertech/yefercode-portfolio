import {OrbitSignal} from '@/components/motion/MotionPrimitives';
import {useLanguage} from '@/components/language/LanguageProvider';
import {FiLayers,FiTarget,FiCheckCircle,FiMonitor,FiCpu,FiDatabase} from 'react-icons/fi';
import styles from './CaseStudy.module.css';
const cases:Record<string,{problem:string;problemEn:string;layers:string[];layersEn:string[];decision:string;decisionEn:string}>={
  "Gobernux": {
    "problem": "Fragmentación de la información administrativa y contractual.",
    "problemEn": "Fragmented administrative and contracting information.",
    "layers": [
      "Interfaz Next.js / React",
      "Validación y reglas de negocio",
      "MongoDB y documentos"
    ],
    "layersEn": [
      "Next.js / React interface",
      "Validation and business rules",
      "MongoDB and documents"
    ],
    "decision": "Centralización de contratos, pagos, presupuesto y permisos con trazabilidad.",
    "decisionEn": "Centralized contracts, payments, budget and permissions with traceability."
  },
  "Ventanix": {
    "problem": "Correspondencia dispersa y dificultad para controlar plazos.",
    "problemEn": "Scattered correspondence and difficulty tracking deadlines.",
    "layers": [
      "Next.js / TypeScript",
      "Registro y clasificación",
      "Supabase / Google Sheets"
    ],
    "layersEn": [
      "Next.js / TypeScript",
      "Registration and classification",
      "Supabase / Google Sheets"
    ],
    "decision": "Separación de radicación, seguimiento y configuración por dependencia.",
    "decisionEn": "Separation of registration, tracking and department configuration."
  },
  "TerrUX": {
    "problem": "Dificultad para relacionar metas físicas y ejecución financiera.",
    "problemEn": "Difficulty relating physical targets to financial execution.",
    "layers": [
      "Interfaz Next.js",
      "Análisis y conciliación",
      "MongoDB / SheetJS"
    ],
    "layersEn": [
      "Next.js interface",
      "Analysis and reconciliation",
      "MongoDB / SheetJS"
    ],
    "decision": "Diferenciar el avance físico de la ejecución presupuestal.",
    "decisionEn": "Distinguish physical progress from budget execution."
  },
  "Nexus": {
    "problem": "Instrumentos y evidencias TIC dispersos.",
    "problemEn": "Scattered ICT instruments and evidence.",
    "layers": [
      "PWA Astro",
      "Catálogos y autodiagnóstico",
      "IndexedDB / localStorage"
    ],
    "layersEn": [
      "Astro PWA",
      "Catalogues and self-assessment",
      "IndexedDB / localStorage"
    ],
    "decision": "Enfoque local-first con organización de evidencias.",
    "decisionEn": "Local-first approach to evidence organization."
  },
  "IRIS": {
    "problem": "Necesidad de practicar decisiones de respuesta sin incidentes reales.",
    "problemEn": "Need to practice response decisions without real incidents.",
    "layers": [
      "Next.js / React",
      "Escenarios y ejercicios",
      "PostgreSQL / Prisma"
    ],
    "layersEn": [
      "Next.js / React",
      "Scenarios and exercises",
      "PostgreSQL / Prisma"
    ],
    "decision": "Separar escenarios simulados de evidencias operativas reales.",
    "decisionEn": "Separate simulated scenarios from real operational evidence."
  },
  "Inventux": {
    "problem": "Seguimiento complejo de movimientos y custodia de activos.",
    "problemEn": "Complex tracking of asset movements and custody.",
    "layers": [
      "Next.js / React",
      "Inventario y movimientos",
      "MongoDB / QR"
    ],
    "layersEn": [
      "Next.js / React",
      "Inventory and movements",
      "MongoDB / QR"
    ],
    "decision": "Trazabilidad del ciclo de vida mediante registros y consultas.",
    "decisionEn": "Lifecycle traceability through records and queries."
  },
  "SedeUX": {
    "problem": "Preparación repetitiva de publicaciones institucionales.",
    "problemEn": "Repetitive preparation of institutional publications.",
    "layers": [
      "Flutter / Dart",
      "Clasificación y revisión",
      "Playwright / CMS"
    ],
    "layersEn": [
      "Flutter / Dart",
      "Classification and review",
      "Playwright / CMS"
    ],
    "decision": "Automatizar la preparación sin eliminar la revisión humana.",
    "decisionEn": "Automate preparation while preserving human review."
  },
  "Don Cívico Digital": {
    "problem": "Necesidad de recursos accesibles para sensibilización en seguridad.",
    "problemEn": "Need for accessible security-awareness resources.",
    "layers": [
      "React / TypeScript",
      "Misiones e infografías",
      "SVG / exportación"
    ],
    "layersEn": [
      "React / TypeScript",
      "Missions and infographics",
      "SVG / export"
    ],
    "decision": "Recursos interactivos y reutilizables, con indicadores basados en datos aportados.",
    "decisionEn": "Interactive reusable resources with indicators based on supplied data."
  },
  "Umbral": {
    "problem": "Preparación para convocatorias con contenidos y práctica organizados.",
    "problemEn": "Preparation for recruitment with structured content and practice.",
    "layers": [
      "React / Vite",
      "Lecciones y simulacros",
      "Zustand / PWA"
    ],
    "layersEn": [
      "React / Vite",
      "Lessons and mock exams",
      "Zustand / PWA"
    ],
    "decision": "Progreso independiente y uso offline como objetivos de experiencia.",
    "decisionEn": "Independent progress and offline use as experience goals."
  }
};
export function CaseStudy({name}:{name:string}){
 const {t,language}=useLanguage();const item=cases[name];if(!item)return null;const layers=language==='en'?item.layersEn:item.layers;
 const labels=[t('Interfaz','Interface'),t('Procesamiento','Processing'),t('Datos y servicios','Data and services')];const icons=[FiMonitor,FiCpu,FiDatabase];
 return <section className={styles.study}><div className={styles.intro}><div><h3><FiTarget aria-hidden="true"/>{t('El desafío','The challenge')}</h3><p>{t(item.problem,item.problemEn)}</p></div><div><h3><FiCheckCircle aria-hidden="true"/>{t('Enfoque de diseño','Design approach')}</h3><p>{t(item.decision,item.decisionEn)}</p></div></div><h3 className={styles.diagramTitle}><FiLayers aria-hidden="true"/>{t('Arquitectura conceptual','Conceptual architecture')}</h3><div className={styles.diagram}>{layers.map((layer,i)=>{const Icon=icons[i];return <div className={styles.stage} key={layer}><div className={styles.step} style={{animationDelay:i*100+'ms'}}><span className={styles.index}>0{i+1}</span><div className={styles.glyph}><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" className={styles.orbit}/><circle cx="40" cy="40" r="36" pathLength="1" className={styles.ring}/><OrbitSignal cx={40} cy={40} r={36}/></svg><Icon aria-hidden="true"/></div><small>{labels[i]}</small><strong>{layer}</strong></div>{i<layers.length-1&&<svg className={styles.connector} viewBox="0 0 40 24" aria-hidden="true"><path d="M0 12H35M29 6L35 12L29 18" pathLength="1"/></svg>}</div>})}</div></section>;
}
