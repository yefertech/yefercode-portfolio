import type { IconType } from 'react-icons';
import { SiNextdotjs, SiReact, SiTypescript, SiNodedotjs, SiMongodb, SiStyledcomponents, SiPuppeteer, SiGooglechrome, SiCloudinary, SiVercel, SiOpenai, SiGoogle, SiGooglesheets, SiGoogledrive, SiSupabase, SiNetlify, SiJsonwebtokens, SiAstro, SiCss3, SiJavascript, SiPwa, SiPostgresql, SiPrisma, SiTailwindcss, SiFlutter, SiDart, SiVite, SiHtml5, SiSvg, SiReactrouter, SiVitest } from 'react-icons/si';
import { FiCode, FiDatabase, FiFileText, FiGrid, FiLock, FiGlobe, FiImage, FiTool } from 'react-icons/fi';

const brands: Record<string, IconType> = {"Next.js": SiNextdotjs,
"React": SiReact,
"TypeScript": SiTypescript,
"Node.js": SiNodedotjs,
"MongoDB": SiMongodb,
"Styled Components": SiStyledcomponents,
"Puppeteer": SiPuppeteer,
"Chromium": SiGooglechrome,
"Cloudinary": SiCloudinary,
"Vercel Blob": SiVercel,
"OpenAI SDK": SiOpenai,
"Google Generative AI SDK": SiGoogle,
"Google Sheets": SiGooglesheets,
"Google Drive": SiGoogledrive,
"Supabase": SiSupabase,
"Google OAuth": SiGoogle,
"Netlify": SiNetlify,
"JWT": SiJsonwebtokens,
"Astro": SiAstro,
"CSS": SiCss3,
"JavaScript": SiJavascript,
"PWA": SiPwa,
"PostgreSQL": SiPostgresql,
"Prisma": SiPrisma,
"Tailwind CSS": SiTailwindcss,
"Flutter": SiFlutter,
"Dart": SiDart,
"Google Chrome": SiGooglechrome,
"Vite": SiVite,
"HTML": SiHtml5,
"SVG": SiSvg,
"React Router": SiReactrouter,
"Vitest": SiVitest};
const colors: Record<string, string> = {
  "Next.js": "currentColor",
  "React": "#149ECA",
  "TypeScript": "#3178C6",
  "Node.js": "#539E43",
  "MongoDB": "#159957",
  "Styled Components": "#DB7093",
  "Puppeteer": "#20A987",
  "Chromium": "#4285F4",
  "Google Chrome": "#4285F4",
  "Cloudinary": "#5175FF",
  "Vercel Blob": "currentColor",
  "OpenAI SDK": "currentColor",
  "Google Generative AI SDK": "#4285F4",
  "Google Sheets": "#159447",
  "Google Drive": "#4285F4",
  "Supabase": "#2BAE76",
  "Google OAuth": "#4285F4",
  "Netlify": "#00AD9F",
  "Astro": "#F05B36",
  "CSS": "#1572B6",
  "JavaScript": "#D5A900",
  "PWA": "#7952B3",
  "PostgreSQL": "#497FAE",
  "Prisma": "currentColor",
  "Tailwind CSS": "#0EA5B7",
  "Flutter": "#2196E8",
  "Dart": "#0175C2",
  "Vite": "#8464F5",
  "HTML": "#E34F26",
  "SVG": "#D69E00",
  "React Router": "#E94351",
  "Vitest": "#729B1B"
};
const groups: [string, RegExp, IconType][] = [
  ['Datos y almacenamiento', /MongoDB|Mongoose|PostgreSQL|Prisma|Supabase|IndexedDB|localStorage|Vercel Blob|Google Drive|Cloudinary|Google Sheets/i, FiDatabase],
  ['Documentos y multimedia', /PDF|Excel|SheetJS|JSZip|Mammoth|Tesseract|CloudConvert|Canvas|html-to-image|SVG|file_picker/i, FiFileText],
  ['Seguridad e identidad', /Auth|OAuth|JWT|bcrypt|Argon|JOSE|crypto|secure_storage/i, FiLock],
  ['Automatización y servicios', /Playwright|Puppeteer|Chromium|Chrome|OpenAI|OpenRouter|Google Generative|Netlify|Resend|Email|Axios|Service Worker|Workbox/i, FiGlobe],
  ['Interfaz y experiencia', /React Select|React Day|React Date|React Loading|React Hook|TanStack|Lucide|Heroicons|Tiptap|Recharts|Styled|CSS|Tailwind|Sonner|Driver|Motion|Radix|DiceBear/i, FiGrid],
];
const fallback = (name: string) => groups.find(([,pattern]) => pattern.test(name))?.[2] ?? (/QR|scanic/i.test(name) ? FiImage : /Winston|Vitest|date-fns/i.test(name) ? FiTool : FiCode);
export function TechnologyIcon({ name }: { name: string }) {
  const Icon = brands[name] ?? fallback(name);
  return <Icon aria-hidden="true" focusable="false" style={{ color: colors[name] ?? 'var(--c-blue-100)' }} />;
}
export function groupTechnologies(names: string[]) {
  const order = ['Lenguajes y arquitectura', ...groups.map(([label]) => label), 'Otras herramientas'];
  const grouped: Record<string, string[]> = {};
  for (const name of names) {
    const label = groups.find(([,pattern]) => pattern.test(name))?.[0] ?? (/Next.js|React$|TypeScript|Node.js|JavaScript|Astro|Flutter|Dart|Vite|HTML|PWA|React Router|Zustand/i.test(name) ? order[0] : 'Otras herramientas');
    (grouped[label] ??= []).push(name);
  }
  return order.filter(label => grouped[label]?.length).map(label => ({ label, names: grouped[label] }));
}
