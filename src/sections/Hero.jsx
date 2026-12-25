import { PlayLink } from '../components'
import { business } from '../data/business.js'
import { useLanguage } from '../language.jsx'

export default function Hero() {
  const { lang, t } = useLanguage()
  const [name, other, otherLang] =
    lang === 'pa' ? [business.punjabiName, business.name, 'en'] : [business.name, business.punjabiName, 'pa']

  return (
    <section id="top">
      <div className="hero">
        <h1>
          {t.hero.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <div className="hero-side">
          <p>
            <strong>
              {name} (<span lang={otherLang}>{other}</span>)
            </strong>{' '}
            {t.hero.text}
          </p>
          <div className="actions">
            <a className="btn" href="#contact">
              {t.hero.ask}
            </a>
            <PlayLink />
          </div>
        </div>
      </div>
      <div className="scene" aria-hidden="true" />
    </section>
  )
}
