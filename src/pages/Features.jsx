import { FeatureGrid, PageHead } from '../components'
import { features } from '../data/business.js'

export default function Features() {
  return (
    <>
      <PageHead title="Features">What the Android app does for a farmer, from sowing to harvest.</PageHead>
      <div className="section">
        <h2 className="sr-only">All features</h2>
        <FeatureGrid items={features} />
      </div>
    </>
  )
}
