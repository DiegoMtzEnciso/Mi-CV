import { AmbientBackground } from '@/components/background/AmbientBackground.jsx'
import { AppDock } from '@/components/layout/AppDock.jsx'
import { Footer } from '@/components/layout/Footer.jsx'
import { Header } from '@/components/layout/Header.jsx'
import { useLanguage } from './i18n/LanguageContext.js'
import { About } from './sections/About.jsx'
import { Contact } from './sections/Contact.jsx'
import { Hero } from './sections/Hero.jsx'
import { Projects } from './sections/Projects.jsx'
import { Results } from './sections/Results.jsx'
import { Stack } from './sections/Stack.jsx'

export default function App() {
  const { t } = useLanguage()

  return (
    <>
      <a href="#main" className="skip-link">
        {t.a11y.skip}
      </a>
      <AmbientBackground />
      <Header />
      <AppDock />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Results />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
