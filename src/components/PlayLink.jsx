import { business } from '../data/business.js'

export default function PlayLink() {
  return business.playUrl ? (
    <a className="btn" href={business.playUrl}>
      Get it on Google Play
    </a>
  ) : (
    <p className="soon">Coming to Google Play</p>
  )
}
