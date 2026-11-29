import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'https://yefertech.netlify.app'),
  alternates: {canonical:'/',languages:{es:'/',en:'/en'}},
  manifest: '/manifest.webmanifest',
  icons: {icon:'/img/yefertech-light.png',apple:'/img/yefertech-light.png'},
  title: 'YeferTech | Portafolio',
  description: 'Ingeniería de software, ciberseguridad, GovTech y automatización. Conoce el ecosistema de proyectos YeferTech.',
  authors: [{ name: 'Yeferson Camilo Zaque' }],
  robots: 'index, follow',
  category: 'Portfolio',
  openGraph: { locale: 'es_CO', type: 'website', images:[{url:'/img/social-card.png',width:1200,height:630}], title: 'YeferTech | Portafolio', description: 'Código, seguridad y soluciones reales.' },
  twitter: { card: 'summary_large_image', images:['/img/social-card.png'], title: 'YeferTech | Portafolio', description: 'Código, seguridad y soluciones reales.' }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={poppins.className}>{children}</body>
    </html>
  )
}
