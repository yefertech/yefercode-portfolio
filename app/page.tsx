import { Experience, Footer, Header, Hero, Projects, Skills } from '@/components'

import { LanguageProvider } from '@/components/language/LanguageProvider';

import { Specializations, PublicActivity, Contact, PortfolioUtilities } from '@/components/portfolio/PortfolioExtras';

export default function Home() {
  return (
    <LanguageProvider>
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
