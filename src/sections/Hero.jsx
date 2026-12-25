import { useNames } from '../components/useNames.js'
import { useLanguage } from '../language.jsx'

export default function Hero() {
  const { t } = useLanguage()
  const names = useNames()

  return (
    <section id="top">
      <div className="hero">
        <h1>{t.hero.title}</h1>
      </div>
      {/* A drawing with the app's name in its sky. The header already says the name aloud. */}
      <div className="scene" aria-hidden="true">
        <div className="brand">
          <img src="assets/icon.png" alt="" />
          <div>
            <p className="kicker">{t.hero.introducing}</p>
            {names.map(([code, name]) => (
              <p key={code} lang={code}>
                {name}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
