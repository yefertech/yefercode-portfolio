import type { MetadataRoute } from 'next';
export default function robots():MetadataRoute.Robots{const base=process.env.NEXT_PUBLIC_SITE_URL||process.env.URL||'https://yefertech.netlify.app';return {rules:{userAgent:'*',allow:'/'},sitemap:new URL('/sitemap.xml',base).toString()};}
