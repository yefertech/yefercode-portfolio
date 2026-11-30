import { Experience, Footer, Header, Hero, Projects, Skills } from '@/components'

import { LanguageProvider } from '@/components/language/LanguageProvider';

import { Specializations, PublicActivity, Contact, PortfolioUtilities } from '@/components/portfolio/PortfolioExtras';

import { MotionDirector } from '@/components/motion/MotionDirector';
import { StoryDivider } from '@/components/motion/StoryGraphics';

export default function PortfolioPage({ initialLanguage = 'es' }: { initialLanguage?: 'es' | 'en' }) {
  return (
    <LanguageProvider initialLanguage={initialLanguage}>
    <div id="portfolio-story" className="portfolio-entry">
      <MotionDirector />
      <Header />
      <div id="inicio"><Hero /></div>
      <StoryDivider variant={0}/>
      <Specializations />
      <StoryDivider variant={1}/>
      <Skills />
      <StoryDivider variant={2}/>
      <Experience />
      <StoryDivider variant={0}/>
      <Projects />
      <StoryDivider variant={1}/>
      <PublicActivity />
      <StoryDivider variant={2}/>
      <Contact />
      <Footer />
      <PortfolioUtilities />
    </div>
    </LanguageProvider>
  )
}
