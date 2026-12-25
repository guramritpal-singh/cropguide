import { useLanguage } from '../language.jsx'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top">
      <div className="hero">
        <h1>{t.hero.title}</h1>
      </div>
      <div className="scene" aria-hidden="true" />
    </section>
  )
}
