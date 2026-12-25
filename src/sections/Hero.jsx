import { PlayLink } from '../components'
import { business, hero } from '../data/business.js'

export default function Hero() {
  return (
    <section id="top">
      <div className="hero">
        <h1>
          {hero.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <div className="hero-side">
          <p>
            <strong>
              {business.name} (<span lang="pa">{business.punjabiName}</span>)
            </strong>{' '}
            {hero.text}
          </p>
          <div className="actions">
            <a className="btn" href="#contact">
              Ask for an account
            </a>
            <PlayLink />
          </div>
        </div>
      </div>
      <div className="scene" aria-hidden="true" />
    </section>
  )
}
