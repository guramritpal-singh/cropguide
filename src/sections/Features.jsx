import { FeatureGrid } from '../components'
import { useLanguage } from '../language.jsx'

export default function Features() {
  const { t } = useLanguage()

  return (
    <section id="features" className="section">
      <h2>{t.features.title}</h2>
      <p className="intro">{t.features.intro}</p>
      <FeatureGrid items={t.features.items} />
    </section>
  )
}
