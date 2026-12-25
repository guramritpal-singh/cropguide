import { FeatureGrid } from '../components'
import { features } from '../data/business.js'

export default function Features() {
  return (
    <section id="features" className="section">
      <h2>Features</h2>
      <p className="intro">What the Android app does for a farmer, from sowing to harvest.</p>
      <FeatureGrid items={features} />
    </section>
  )
}
