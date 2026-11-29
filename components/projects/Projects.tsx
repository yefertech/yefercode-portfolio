import { Project, Title } from '@/components'
import styles from './Projects.module.css'

const projects = [
  {
    "title": "Gobernux",
    "subtitle": "Proyecto principal · GovTech",
    "description": "Gestión administrativa, contratos, pagos y reportes en una plataforma web institucional.",
    "image": "/img/projects/brands/gobernux.png",
    "skills": [
      "Next.js",
      "React",
      "MongoDB"
    ],
    "url": "",
    "featured": true
  },
  {
    "title": "Ventanix",
    "subtitle": "En desarrollo",
    "description": "Gestión de correspondencia, trámites y PQRSD.",
    "image": "/img/projects/brands/ventanix.svg",
    "skills": [
      "Next.js",
      "TypeScript",
      "Supabase"
    ],
    "url": "",
    "featured": false
  },
  {
    "title": "TerrUX",
    "subtitle": "Planeación territorial",
    "description": "Seguimiento de metas, proyectos y ejecución presupuestal.",
    "image": "/img/projects/brands/terrux.svg",
    "skills": [
      "Next.js",
      "MongoDB"
    ],
    "url": "",
    "featured": false
  },
  {
    "title": "Nexus",
    "subtitle": "Gobierno Digital",
    "description": "Catálogo de instrumentos, evidencias y seguimiento TIC.",
    "image": "/img/projects/brands/nexus.png",
    "skills": [
      "Astro",
      "PWA"
    ],
    "url": "",
    "featured": false
  },
  {
    "title": "IRIS",
    "subtitle": "En desarrollo",
    "description": "Preparación institucional ante incidentes de ciberseguridad.",
    "image": "/img/projects/brands/iris.png",
    "skills": [
      "Next.js",
      "PostgreSQL"
    ],
    "url": "",
    "featured": false
  },
  {
    "title": "Inventux",
    "subtitle": "Gestión de activos",
    "description": "Inventarios, custodia y préstamos.",
    "image": "/img/projects/brands/inventux.svg",
    "skills": [
      "Next.js",
      "MongoDB"
    ],
    "url": "",
    "featured": false
  },
  {
    "title": "SedeUX",
    "subtitle": "Automatización editorial",
    "description": "Preparación y clasificación de publicaciones con revisión humana.",
    "image": "/img/projects/brands/sedeux.png",
    "skills": [
      "Flutter",
      "Playwright",
      "IA"
    ],
    "url": "",
    "featured": false
  },
  {
    "title": "Don Cívico Digital",
    "subtitle": "Cultura de seguridad",
    "description": "Recursos educativos, infografías y ejercicios interactivos.",
    "image": "/img/projects/brands/don-civico.svg",
    "skills": [
      "React",
      "SVG"
    ],
    "url": "",
    "featured": false
  },
  {
    "title": "Umbral",
    "subtitle": "Educación",
    "description": "PWA independiente de aprendizaje para convocatorias públicas.",
    "image": "/img/projects/brands/umbral.png",
    "skills": [
      "React",
      "PWA"
    ],
    "url": "https://github.com/yefertech/umbral",
    "featured": false
  },
  {
    "title": "Sismo Red",
    "subtitle": "Prototipo comunitario",
    "description": "Mediciones compartidas entre dispositivos; no sustituye alertas oficiales.",
    "image": "/img/projects/brands/sismo.svg",
    "skills": [
      "Android",
      "Supabase"
    ],
    "url": "https://github.com/yefertech/Sismo-Red",
    "featured": false
  },
  {
    "title": "SECOP II Automatizador",
    "subtitle": "Automatización documental",
    "description": "Consulta y organización de documentación contractual con acceso autorizado.",
    "image": "",
    "skills": [
      "Electron",
      "Playwright",
      "SQLite"
    ],
    "url": "",
    "featured": false
  }
];

export const Projects = () => (
  <section className={styles.projects} id="proyectos">
    <div className={styles.projects__container}>
      <Title title="Proyectos" smallTitle="Ecosistema YeferTech" />
      <div className={styles.projects__list}>
        {projects.map((project, index) => <Project key={project.title} {...project} imagePosition={index % 2 ? 'right' : 'left'} />)}
      </div>
    </div>
  </section>
);
