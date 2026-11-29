import { Experience, Footer, Header, Hero, Projects, Skills } from '@/components'

import { LanguageProvider } from '@/components/language/LanguageProvider';

import { Specializations, PublicActivity, Contact, PortfolioUtilities } from '@/components/portfolio/PortfolioExtras';

export default function PortfolioPage({ initialLanguage = 'es' }: { initialLanguage?: 'es' | 'en' }) {
  return (
    <LanguageProvider initialLanguage={initialLanguage}>
    <div>
      <Header />
      <div id="inicio"><Hero /></div>
      <Specializations />
      <Skills />
      <Experience />
      <Projects />
      <PublicActivity />
      <Contact />
      <Footer />
      <PortfolioUtilities />
    </div>
    </LanguageProvider>
  )
}
