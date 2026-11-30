// Direct manifest evidence, reviewed 2026-11-29. No proficiency percentages.
// Other portfolio declarations are not treated as manifest-confirmed evidence.
export const evidence:Record<string,string[]> = {
  "Next.js": [
    "Gobernux",
    "Ventanix",
    "TerrUX",
    "IRIS",
    "Inventux"
  ],
  "React": [
    "Gobernux",
    "Ventanix",
    "TerrUX",
    "IRIS",
    "Inventux",
    "Don Cívico Digital",
    "Umbral"
  ],
  "TypeScript": [
    "Gobernux",
    "Ventanix",
    "TerrUX",
    "Nexus",
    "IRIS",
    "Inventux",
    "Don Cívico Digital",
    "Umbral"
  ],
  "Astro": [
    "Nexus"
  ],
  "Vite": [
    "Don Cívico Digital",
    "Umbral"
  ],
  "Flutter": [
    "SedeUX"
  ],
  "Dart": [
    "SedeUX"
  ],
  "Tailwind CSS": [
    "IRIS"
  ],
  "Styled Components": [
    "Gobernux"
  ],
  "Motion": [
    "Umbral"
  ],
  "Recharts": [
    "Gobernux",
    "Ventanix",
    "TerrUX"
  ],
  "Zustand": [
    "TerrUX",
    "Umbral"
  ],
  "TanStack Table": [
    "Ventanix",
    "Inventux"
  ],
  "Zod": [
    "Gobernux",
    "Ventanix",
    "TerrUX",
    "IRIS",
    "Inventux",
    "Umbral"
  ],
  "Mongoose": [
    "Gobernux",
    "TerrUX",
    "Inventux"
  ],
  "MongoDB": [
    "Gobernux",
    "TerrUX",
    "Inventux"
  ],
  "PostgreSQL": [
    "IRIS"
  ],
  "Prisma": [
    "IRIS"
  ],
  "Vercel Blob": [
    "Gobernux",
    "TerrUX"
  ],
  "Cloudinary": [
    "Gobernux",
    "Inventux"
  ],
  "Auth.js": [
    "IRIS"
  ],
  "JWT": [
    "TerrUX"
  ],
  "JOSE": [
    "Inventux"
  ],
  "bcryptjs": [
    "Gobernux",
    "TerrUX",
    "Inventux"
  ],
  "Argon2": [
    "IRIS"
  ],
  "crypto": [
    "SedeUX"
  ],
  "flutter_secure_storage": [
    "SedeUX"
  ],
  "Playwright": [
    "SedeUX",
    "Umbral"
  ],
  "Puppeteer": [
    "Gobernux",
    "TerrUX",
    "Inventux"
  ],
  "OpenAI SDK": [
    "Gobernux"
  ],
  "Google Generative AI SDK": [
    "Gobernux"
  ],
  "Tesseract.js": [
    "Gobernux",
    "SedeUX"
  ],
  "ExcelJS": [
    "Gobernux",
    "SedeUX"
  ],
  "SheetJS": [
    "Gobernux",
    "TerrUX"
  ],
  "PDF.js": [
    "Gobernux",
    "SedeUX"
  ],
  "jsPDF": [
    "Gobernux",
    "Don Cívico Digital"
  ],
  "Vitest": [
    "Umbral"
  ],
  "Workbox": [
    "Umbral"
  ],
  "JSZip": [
    "Gobernux"
  ],
  "Mammoth": [
    "Gobernux",
    "SedeUX"
  ],
  "React Router": [
    "Umbral"
  ],
  "Lucide React": [
    "Ventanix",
    "TerrUX",
    "IRIS",
    "Inventux",
    "Umbral"
  ],
  "Tiptap": [
    "Gobernux"
  ],
  "Resend": [
    "Inventux"
  ]
};
export type SkillGroup={id:string;title:string;en:string;description:string;descriptionEn:string;items:string[];paths:string[]};
export const skillGroups:SkillGroup[]=[
  {
    "id": "design",
    "title": "Diseño UI/UX",
    "en": "UI/UX design",
    "description": "Prototipado, accesibilidad y diseño centrado en el usuario.",
    "descriptionEn": "Prototyping, accessibility and user-centered design.",
    "items": [
      "Wireframing",
      "Diseño de flujo",
      "Accesibilidad",
      "Prototipado",
      "Diseño responsivo",
      "Figma",
      "Adobe XD",
      "GIMP"
    ],
    "paths": [
      "M22 22H106V106H22Z",
      "M22 39H106M46 39V106",
      "M55 48H96V69H55ZM55 79H96M55 89H85"
    ]
  },
  {
    "id": "frontend",
    "title": "Frontend y móvil",
    "en": "Frontend and mobile",
    "description": "Interfaces web, aplicaciones multiplataforma y experiencias interactivas.",
    "descriptionEn": "Web interfaces, cross-platform applications and interactive experiences.",
    "items": [
      "HTML",
      "CSS",
      "SASS",
      "JavaScript",
      "TypeScript",
      "React",
      "Vue.js",
      "Next.js",
      "Astro",
      "Vite",
      "Flutter",
      "Dart",
      "Redux Toolkit",
      "Tailwind CSS",
      "CSS Modules",
      "Styled Components",
      "Motion",
      "Recharts",
      "Zustand",
      "TanStack Table",
      "Lucide React",
      "React Router",
      "Tiptap",
      "SVG",
      "Chrome Developer Tools",
      "Responsively"
    ],
    "paths": [
      "M15 23H93V91H15ZM15 39H93",
      "M39 48L28 60L39 72M69 48L80 60L69 72M59 45L49 75",
      "M100 53H119V108H100Z"
    ]
  },
  {
    "id": "backend",
    "title": "Backend y arquitectura",
    "en": "Backend and architecture",
    "description": "Servicios, APIs y lógica de negocio.",
    "descriptionEn": "Services, APIs and business logic.",
    "items": [
      "Node.js",
      "Express",
      "Python",
      "C#",
      "PHP",
      "REST API",
      "Socket.IO",
      "Zod",
      "Postman",
      "Resend"
    ],
    "paths": [
      "M24 23H104V43H24ZM24 54H104V74H24ZM24 85H104V105H24Z",
      "M34 33H42M34 64H42M34 95H42M85 33H94M85 64H94M85 95H94"
    ]
  },
  {
    "id": "data",
    "title": "Datos y almacenamiento",
    "en": "Data and storage",
    "description": "Persistencia, bases de datos, documentos y almacenamiento local.",
    "descriptionEn": "Persistence, databases, documents and local storage.",
    "items": [
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "Supabase",
      "Prisma",
      "IndexedDB",
      "localStorage",
      "Google Sheets",
      "Google Drive",
      "Vercel Blob",
      "Cloudinary",
      "ExcelJS",
      "SheetJS",
      "PDF.js",
      "jsPDF",
      "JSZip",
      "Mammoth"
    ],
    "paths": [
      "M27 30C27 12 101 12 101 30S27 48 27 30ZM27 30V94C27 112 101 112 101 94V30",
      "M27 50C27 68 101 68 101 50M27 72C27 90 101 90 101 72"
    ]
  },
  {
    "id": "security",
    "title": "Ciberseguridad",
    "en": "Cybersecurity",
    "description": "Identidad, autenticación, protección de datos y análisis forense.",
    "descriptionEn": "Identity, authentication, data protection and forensics.",
    "items": [
      "Seguridad de la información",
      "Análisis forense digital",
      "Control de acceso",
      "Auth.js",
      "JWT",
      "JOSE",
      "bcryptjs",
      "Argon2",
      "Google OAuth",
      "crypto",
      "flutter_secure_storage"
    ],
    "paths": [
      "M64 13L105 29V60Q105 92 64 116Q23 92 23 60V29Z",
      "M44 62L58 76L85 44"
    ]
  },
  {
    "id": "automation",
    "title": "DevOps, automatización e IA",
    "en": "DevOps, automation and AI",
    "description": "Despliegues, pruebas, automatización documental e integraciones de IA.",
    "descriptionEn": "Deployments, testing, document automation and AI integrations.",
    "items": [
      "Git",
      "GitHub",
      "Netlify",
      "Docker",
      "Playwright",
      "Puppeteer",
      "Vitest",
      "PWA",
      "Workbox",
      "Service Worker",
      "OpenAI SDK",
      "Google Generative AI SDK",
      "OpenRouter",
      "Tesseract.js"
    ],
    "paths": [
      "M20 64H64V25H108M64 64V103H108",
      "M12 56H28V72H12ZM56 56H72V72H56ZM100 17H116V33H100ZM100 95H116V111H100Z"
    ]
  }
];
export const englishLabels:Record<string,string>={'Diseño de flujo':'Flow design','Accesibilidad':'Accessibility','Prototipado':'Prototyping','Diseño responsivo':'Responsive design','Seguridad de la información':'Information security','Análisis forense digital':'Digital forensics','Control de acceso':'Access control'};
