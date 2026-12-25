import { useEffect, useRef } from 'react'
import { Footer, Header } from './components'
import { business } from './data/business.js'
import useHashRoute from './hooks/useHashRoute.js'
import { About, Contact, Features, Home, HowItWorks, NotFound } from './pages'

const routes = {
  '/': ['Crop calendar and advice', <Home />],
  '/features': ['Features', <Features />],
  '/how-it-works': ['How it works', <HowItWorks />],
  '/about': ['About', <About />],
  '/contact': ['Contact', <Contact />],
}

export default function App() {
  const path = useHashRoute()
  const main = useRef(null)
  const previousPath = useRef(path)

  const [title, page] = routes[path] ?? ['Page not found', <NotFound />]

  useEffect(() => {
    document.title = `${business.name} — ${title}`
  }, [title])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (previousPath.current !== path) main.current.focus({ preventScroll: true })
    previousPath.current = path
  }, [path])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" tabIndex="-1" ref={main}>
        <section key={path} className="view active">
          {page}
        </section>
      </main>
      <Footer />
    </>
  )
}
