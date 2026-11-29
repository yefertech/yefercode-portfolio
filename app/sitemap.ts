import type { MetadataRoute } from 'next';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||process.env.URL||'https://yefertech.netlify.app';return ['/', '/en'].map(path=>({url:new URL(path,base).toString()}));}
