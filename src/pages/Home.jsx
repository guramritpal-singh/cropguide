import { FeatureGrid, PlayLink, Steps } from '../components'
import { benefits, business, hero, tagline } from '../data/business.js'

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>
          {hero.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <div className="hero-side">
          <p className="kicker">
            {business.name} (<span lang="pa">{business.punjabiName}</span>): {tagline}
          </p>
          <p>{hero.text}</p>
          <div className="actions">
            <a className="btn" href="#/contact">
              Ask for an account
            </a>
            <PlayLink />
          </div>
        </div>
      </div>
      <div className="scene" aria-hidden="true" />
      <div className="section">
        <h2>Why farmers would use it</h2>
        <FeatureGrid items={benefits} />
        <a className="text-link" href="#/features">
          See all features →
        </a>
      </div>
      <Steps />
    </>
  )
}
