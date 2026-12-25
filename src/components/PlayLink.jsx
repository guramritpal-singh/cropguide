import { business } from '../data/business.js'
import { useLanguage } from '../language.jsx'

export default function PlayLink() {
  const { t } = useLanguage()

  return business.playUrl ? (
    <a className="btn" href={business.playUrl}>
      {t.play.get}
    </a>
  ) : (
    <p className="soon">{t.play.soon}</p>
  )
}
