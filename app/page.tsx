import { Experience, Footer, Header, Hero, Projects, Skills } from '@/components'

import { LanguageProvider } from '@/components/language/LanguageProvider';

export default function Home() {
  return (
    <LanguageProvider>
    <div>
      <Header />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Footer />
    </div>
    </LanguageProvider>
  )
}
