import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'YeferTech | Portafolio',
  description: 'Ingeniería de software, ciberseguridad, GovTech y automatización. Conoce el ecosistema de proyectos YeferTech.',
  authors: [{ name: 'Yeferson Camilo Zaque' }],
  robots: 'index, follow',
  category: 'Portfolio',
  openGraph: { locale: 'es_CO', type: 'website', title: 'YeferTech | Portafolio', description: 'Código, seguridad y soluciones reales.' },
  twitter: { card: 'summary', title: 'YeferTech | Portafolio', description: 'Código, seguridad y soluciones reales.' }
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
