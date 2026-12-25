import { screens } from '../data/business.js'

export default function ScreenGrid() {
  return (
    <div className="grid cards">
      {screens.map(({ title, text, screenshot, colors: [base, accent] }) => (
        <article key={title} className="card">
          {screenshot ? (
            <img className="shot" src={screenshot} alt={`The ${title} screen of the app`} loading="lazy" />
          ) : (
            <div
              className="swatch"
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at 75% 30%, ${accent} 0 14%, transparent 15%), radial-gradient(ellipse at 20% 110%, ${accent} 0 35%, transparent 36%), ${base}`,
              }}
            />
          )}
          <h2 className="card-title">{title}</h2>
          <p>{text}</p>
        </article>
      ))}
    </div>
  )
}
