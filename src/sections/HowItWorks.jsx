import { ScreenGrid, Steps } from '../components'
import { useLanguage } from '../language.jsx'

export default function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section id="how-it-works">
      <div className="section band">
        <h2>{t.how.title}</h2>
        <Steps />
      </div>
      <div className="section">
        <h3 className="subhead">{t.how.screensTitle}</h3>
        <ScreenGrid />
      </div>
    </section>
  )
}
