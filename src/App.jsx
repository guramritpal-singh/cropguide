import { Footer, Header } from './components'
import useSections from './hooks/useSections.js'
import { useLanguage } from './language.jsx'
import { About, Contact, Features, Hero, HowItWorks } from './sections'

export default function App() {
  const current = useSections()
  const { t } = useLanguage()

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header current={current} />
      <main id="main" tabIndex="-1">
        <Hero />
        <Features />
        <HowItWorks />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
