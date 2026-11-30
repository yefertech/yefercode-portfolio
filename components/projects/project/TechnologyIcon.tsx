import { LuLayoutPanelTop } from 'react-icons/lu';
import { LiaSitemapSolid } from 'react-icons/lia';
import { BsPhoneFlip, BsReverseLayoutTextWindowReverse } from 'react-icons/bs';
import { MdOutlineScreenshotMonitor } from 'react-icons/md';
import { FaUserGear, FaPython, FaSass, FaVuejs, FaChrome } from 'react-icons/fa6';
import { FaFigma, FaPhp, FaGithub } from 'react-icons/fa';
import { SiAdobexd, SiGimp, SiExpress, SiPostman, SiRedux, SiSocketdotio, SiDocker } from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import { AiOutlineApi } from 'react-icons/ai';
import { FiShield, FiSearch, FiKey, FiGitBranch, FiZap, FiLayers, FiCheckCircle } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { SiNextdotjs, SiReact, SiTypescript, SiNodedotjs, SiMongodb, SiStyledcomponents, SiPuppeteer, SiGooglechrome, SiVercel, SiOpenai, SiGoogle, SiGooglesheets, SiGoogledrive, SiSupabase, SiNetlify, SiJsonwebtokens, SiAstro, SiCss3, SiJavascript, SiPwa, SiPostgresql, SiPrisma, SiTailwindcss, SiFlutter, SiDart, SiVite, SiHtml5, SiSvg, SiReactrouter, SiVitest } from 'react-icons/si';
import { FiCode, FiDatabase, FiFileText, FiGrid, FiLock, FiGlobe, FiImage, FiTool } from 'react-icons/fi';

const brands: Record<string, IconType> = {"Wireframing":LuLayoutPanelTop,"Diseño de flujo":LiaSitemapSolid,"Accesibilidad":FaUserGear,"Prototipado":BsReverseLayoutTextWindowReverse,"Diseño responsivo":MdOutlineScreenshotMonitor,"Figma":FaFigma,"Adobe XD":SiAdobexd,"GIMP":SiGimp,"SASS":FaSass,"Vue.js":FaVuejs,"Redux Toolkit":SiRedux,"Socket.IO":SiSocketdotio,"Chrome Developer Tools":FaChrome,"Responsively":BsPhoneFlip,"Express":SiExpress,"Python":FaPython,"C#":TbBrandCSharp,"PHP":FaPhp,"REST API":AiOutlineApi,"Docker":SiDocker,"Postman":SiPostman,"GitHub":FaGithub,"Git":FiGitBranch,"Análisis forense digital":FiSearch,"Seguridad de la información":FiShield,"Control de acceso":FiKey,"Auth.js":FiLock,"Playwright":FiCheckCircle,"OpenRouter":FiZap,"CSS Modules":FiLayers,"Next.js": SiNextdotjs,
"React": SiReact,
"TypeScript": SiTypescript,
"Node.js": SiNodedotjs,
"MongoDB": SiMongodb,
"Styled Components": SiStyledcomponents,
"Puppeteer": SiPuppeteer,
"Chromium": SiGooglechrome,
"Cloudinary": FiDatabase,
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
const colors: Record<string, string> = {"Figma":"#A259FF","Adobe XD":"#C53891","GIMP":"#8C8069","SASS":"#CC6699","Vue.js":"#2BAE76","Redux Toolkit":"#7953C7","Socket.IO":"currentColor","Chrome Developer Tools":"#4285F4","Express":"currentColor","Python":"#3776AB","C#":"#8054B3","PHP":"#777BB4","Docker":"#2496ED","Postman":"#E86A33","GitHub":"currentColor","Git":"#F05032","Playwright":"#279B58","OpenRouter":"#7953C7",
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
