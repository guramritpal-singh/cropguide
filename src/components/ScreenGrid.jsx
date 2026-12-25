import { screens } from '../data/business.js'
import { useLanguage } from '../language.jsx'

export default function ScreenGrid() {
  const { t } = useLanguage()

  return (
    <div className="grid cards">
      {screens.map(({ id, screenshot, colors: [base, accent] }) => (
        <article key={id} className="card">
          {screenshot ? (
            <img className="shot" src={screenshot} alt={t.how.screenAlt.replace('{title}', t.screens[id].title)} loading="lazy" />
          ) : (
            <div
              className="swatch"
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at 75% 30%, ${accent} 0 14%, transparent 15%), radial-gradient(ellipse at 20% 110%, ${accent} 0 35%, transparent 36%), ${base}`,
              }}
            />
          )}
          <h4 className="card-title">{t.screens[id].title}</h4>
          <p>{t.screens[id].text}</p>
        </article>
      ))}
    </div>
  )
}
