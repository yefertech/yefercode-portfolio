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
    "featured": true,
    "purpose": "Centralizar la operación administrativa y contractual de entidades locales, con información organizada y trazable según las responsabilidades de cada usuario.",
    "features": [
      "Contratos, obligaciones, modificaciones y supervisión",
      "Presupuesto: rubros, fuentes, metas y CDP",
      "Pagos, facturas, informes, evidencias y retenciones",
      "Documentos exportables, firmas, comunicaciones y agenda",
      "Administración de usuarios, permisos y auditoría"
    ],
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "Styled Components",
      "Heroicons",
      "Tiptap",
      "React PDF",
      "PDF-lib",
      "PDF.js",
      "jsPDF",
      "Puppeteer",
      "Chromium",
      "ExcelJS",
      "SheetJS",
      "JSZip",
      "Mammoth",
      "Tesseract.js",
      "Cloudinary",
      "CloudConvert",
      "Vercel Blob",
      "Recharts",
      "Zod",
      "bcryptjs",
      "Winston",
      "OpenAI SDK",
      "Google Generative AI SDK",
      "React Email"
    ],
    "note": "Las integraciones de IA y servicios externos dependen de su configuración.",
    "dependencies": [
      "@dicebear/core",
      "@dicebear/styles",
      "@google/generative-ai",
      "@heroicons/react",
      "@ilovepdf/ilovepdf-nodejs",
      "@pdfsmaller/pdf-decrypt",
      "@quicktoolsone/pdf-compress",
      "@react-email/render",
      "@react-pdf/renderer",
      "@sparticuz/chromium-min",
      "@tiptap/core",
      "@tiptap/extension-color",
      "@tiptap/extension-link",
      "@tiptap/extension-placeholder",
      "@tiptap/extension-text-style",
      "@tiptap/extension-underline",
      "@tiptap/pm",
      "@tiptap/react",
      "@tiptap/starter-kit",
      "@types/react-window",
      "@vercel/blob",
      "axios",
      "bcryptjs",
      "canvas",
      "cloudconvert",
      "cloudinary",
      "date-fns",
      "date-fns-tz",
      "date-holidays",
      "exceljs",
      "form-data",
      "html2canvas",
      "jspdf",
      "jszip",
      "mammoth",
      "mongoose",
      "next",
      "nspell",
      "openai",
      "pdf-lib",
      "pdf-poppler",
      "pdfjs-dist",
      "pdfjs-dist-legacy",
      "puppeteer-core",
      "react",
      "react-data-table-component",
      "react-dom",
      "react-dropzone",
      "react-image-crop",
      "react-loading-skeleton",
      "react-modal",
      "react-select",
      "react-window",
      "recharts",
      "sharp",
      "sileo",
      "sonner",
      "styled-components",
      "tesseract.js",
      "three",
      "winston",
      "xlsx",
      "zod"
    ],
    "devTools": [
      "@sparticuz/chromium",
      "baseline-browser-mapping",
      "eslint",
      "eslint-config-next",
      "typescript"
    ]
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
    "featured": false,
    "purpose": "Organizar la recepción, asignación y seguimiento de correspondencia y solicitudes ciudadanas, con control de términos y trazabilidad.",
    "features": [
      "Radicación y consulta de correspondencia",
      "Clasificación de solicitudes y PQRSD",
      "Seguimiento de estado y términos",
      "Administración y configuración de dependencias"
    ],
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "CSS Modules",
      "TanStack Table",
      "Lucide React",
      "Recharts",
      "Zod",
      "React Select",
      "React Day Picker",
      "React Loading Skeleton",
      "Google Sheets",
      "Google Drive",
      "Supabase",
      "Google OAuth",
      "Auth.js",
      "Netlify"
    ],
    "note": "Prototipo en desarrollo. Las integraciones y su uso institucional requieren validación.",
    "dependencies": [
      "@tanstack/react-table",
      "lucide-react",
      "next",
      "react",
      "react-day-picker",
      "react-dom",
      "react-loading-skeleton",
      "react-select",
      "recharts",
      "zod"
    ],
    "devTools": [
      "eslint",
      "eslint-config-next",
      "typescript"
    ]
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
    "featured": false,
    "purpose": "Integrar planeación territorial, programación de metas y análisis de ejecución presupuestal sobre fuentes versionadas.",
    "features": [
      "Plan de Desarrollo, Plan Indicativo y POAI",
      "Plan Maestro y proyectos BPIN",
      "Análisis presupuestal y conciliación de fuentes",
      "Indicadores, alertas y reportes",
      "Control de permisos y trazabilidad"
    ],
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "Zustand",
      "Recharts",
      "SheetJS",
      "Vercel Blob",
      "Puppeteer",
      "Chromium",
      "JWT",
      "bcryptjs",
      "Zod",
      "Axios",
      "Lucide React",
      "React Select",
      "Sonner",
      "Driver.js",
      "React Email"
    ],
    "note": "El avance físico no debe inferirse de la ejecución financiera.",
    "dependencies": [
      "@react-email/render",
      "@sparticuz/chromium-min",
      "@vercel/blob",
      "axios",
      "bcryptjs",
      "clsx",
      "driver.js",
      "jsonwebtoken",
      "lucide-react",
      "mongoose",
      "next",
      "puppeteer-core",
      "react",
      "react-dom",
      "react-select",
      "recharts",
      "sonner",
      "xlsx",
      "zod",
      "zustand"
    ],
    "devTools": [
      "eslint",
      "eslint-config-next",
      "typescript",
      "typescript-eslint"
    ]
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
    "featured": false,
    "purpose": "Organizar y respaldar el trabajo técnico de Gobierno Digital y operación TIC desde una PWA local-first.",
    "features": [
      "Catálogo de instrumentos y evidencias TIC",
      "Autodiagnóstico y seguimiento ITA",
      "Seguridad, privacidad e ISO/IEC 27001",
      "Datos abiertos y gestión documental digital",
      "Guías técnicas, reportes y respaldos"
    ],
    "technologies": [
      "Astro",
      "TypeScript",
      "CSS",
      "JavaScript",
      "PWA",
      "Service Worker",
      "localStorage",
      "IndexedDB",
      "JSZip"
    ],
    "note": "No sustituye las evaluaciones oficiales ni el expediente institucional.",
    "dependencies": [
      "@astrojs/check",
      "astro",
      "typescript"
    ],
    "devTools": []
  },
  {
    "title": "IRIS",
    "subtitle": "En desarrollo",
    "description": "Preparación institucional ante incidentes de ciberseguridad.",
    "image": "/img/projects/brands/iris-icon.ico",
    "skills": [
      "Next.js",
      "PostgreSQL"
    ],
    "url": "",
    "featured": false,
    "purpose": "Fortalecer la preparación institucional ante incidentes mediante escenarios didácticos, decisiones y evidencias simuladas.",
    "features": [
      "Acceso y administración de perfiles",
      "Catálogo de escenarios y versiones",
      "Preparación de asignaciones y ejercicios",
      "Demostraciones sintéticas de respuesta",
      "Evaluación y reportes como líneas de desarrollo"
    ],
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "Argon2",
      "Zod",
      "Lucide React",
      "React Select",
      "DiceBear",
      "Tailwind CSS"
    ],
    "note": "En desarrollo; no confundir simulaciones con incidentes reales ni asumir que todos los recorridos pedagógicos están finalizados.",
    "dependencies": [
      "@dicebear/core",
      "@dicebear/styles",
      "@node-rs/argon2",
      "@prisma/adapter-pg",
      "@prisma/client",
      "lucide-react",
      "next",
      "next-auth",
      "pg",
      "react",
      "react-dom",
      "react-select",
      "server-only",
      "zod"
    ],
    "devTools": [
      "@tailwindcss/turbopack",
      "dotenv",
      "eslint",
      "eslint-config-next",
      "prisma",
      "tailwindcss",
      "typescript"
    ]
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
    "featured": false,
    "purpose": "Controlar el ciclo de vida de activos institucionales y sus movimientos con trazabilidad.",
    "features": [
      "Inventario y catálogos de activos",
      "Custodia, préstamos y devoluciones",
      "Accesorios, consumibles y licencias",
      "Mantenimiento y auditoría física",
      "Reportes, permisos y respaldos"
    ],
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "TanStack Table",
      "Lucide React",
      "React Hook Form",
      "React Select",
      "React Datepicker",
      "Zod",
      "JOSE",
      "bcryptjs",
      "Cloudinary",
      "QR Code",
      "jsQR",
      "scanic",
      "Puppeteer",
      "Chromium",
      "React Email",
      "Resend",
      "date-fns",
      "PWA"
    ],
    "note": "La recuperación mediante respaldos requiere pruebas en la infraestructura real.",
    "dependencies": [
      "@sparticuz/chromium-min",
      "@tanstack/react-table",
      "bcryptjs",
      "cloudinary",
      "clsx",
      "date-fns",
      "jose",
      "jsqr",
      "lucide-react",
      "mongoose",
      "next",
      "puppeteer-core",
      "qrcode",
      "react",
      "react-datepicker",
      "react-dom",
      "react-easy-crop",
      "react-email",
      "react-hook-form",
      "react-select",
      "resend",
      "scanic",
      "zod"
    ],
    "devTools": [
      "dotenv",
      "eslint",
      "eslint-config-next",
      "tsx",
      "typescript"
    ]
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
    "featured": false,
    "purpose": "Facilitar la preparación y clasificación de publicaciones institucionales, manteniendo la revisión editorial humana.",
    "features": [
      "Importación de archivos y detección de duplicados",
      "Catálogo de destinos y rutas del CMS",
      "Clasificación local o asistida por IA",
      "Borradores e historial local",
      "Automatización de acceso y grabación de recorridos"
    ],
    "technologies": [
      "Flutter",
      "Dart",
      "Node.js",
      "JavaScript",
      "Playwright Core",
      "Google Chrome",
      "OpenRouter",
      "Tesseract.js",
      "PDF.js",
      "ExcelJS",
      "Mammoth",
      "Canvas",
      "file_picker",
      "crypto",
      "flutter_secure_storage",
      "window_manager"
    ],
    "note": "La publicación final en el CMS es manual.",
    "dependencies": [
      "@napi-rs/canvas",
      "@tesseract.js-data/spa",
      "exceljs",
      "mammoth",
      "pdfjs-dist",
      "playwright-core",
      "tesseract.js",
      "flutter",
      "file_picker",
      "crypto",
      "flutter_secure_storage",
      "window_manager"
    ],
    "devTools": [
      "flutter_test",
      "flutter_lints"
    ]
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
    "featured": false,
    "purpose": "Promover la cultura de seguridad digital con experiencias educativas interactivas y materiales reutilizables.",
    "features": [
      "Mapa interactivo y biblioteca temática",
      "Presentaciones y misiones educativas",
      "Infografías editables",
      "Ejercicios y cuestionarios",
      "Exportación de materiales y balance de sensibilización"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Vite",
      "HTML",
      "CSS",
      "SVG",
      "html-to-image",
      "jsPDF"
    ],
    "note": "Los indicadores de sensibilización requieren datos reales ingresados por el usuario.",
    "dependencies": [
      "html-to-image",
      "jspdf",
      "react",
      "react-dom"
    ],
    "devTools": [
      "@vitejs/plugin-react",
      "typescript",
      "vite"
    ]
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
    "featured": false,
    "purpose": "Facilitar la preparación progresiva para convocatorias públicas mediante una experiencia de aprendizaje independiente.",
    "features": [
      "Biblioteca de cursos DIAN y Procuraduría",
      "Ruta de unidades, módulos y lecciones",
      "Preguntas de práctica y simulacros",
      "Seguimiento independiente de progreso",
      "Instalación PWA y uso offline"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Zustand",
      "Zod",
      "Motion",
      "Radix UI",
      "Lucide React",
      "Vite Plugin PWA",
      "Workbox",
      "Playwright",
      "Vitest",
      "CSS"
    ],
    "note": "Proyecto independiente, sin afiliación ni aval de las entidades convocantes.",
    "dependencies": [
      "@radix-ui/react-progress",
      "@radix-ui/react-tooltip",
      "lucide-react",
      "motion",
      "react",
      "react-dom",
      "react-router-dom",
      "zod",
      "zustand"
    ],
    "devTools": [
      "@eslint/js",
      "@playwright/test",
      "@vitejs/plugin-react",
      "eslint",
      "eslint-plugin-react-hooks",
      "eslint-plugin-react-refresh",
      "globals",
      "typescript",
      "typescript-eslint",
      "vite",
      "vite-plugin-pwa",
      "vitest",
      "workbox-window"
    ]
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
