import { Footer, Header } from './components'
import useSections from './hooks/useSections.js'
import { About, Contact, Features, Hero, HowItWorks } from './sections'

export default function App() {
  const current = useSections()

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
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
