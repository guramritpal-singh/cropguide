import { PlayLink } from '../components'
import { useLanguage } from '../language.jsx'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top">
      <div className="scene" aria-hidden="true" />
      <div className="hero">
        <h1>{t.hero.title}</h1>
        <div className="actions">
          <a className="btn" href="#contact">
            {t.hero.ask}
          </a>
          <PlayLink />
        </div>
      </div>
    </section>
  )
}
