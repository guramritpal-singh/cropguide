import { Fill } from '../components'
import { business } from '../data/business.js'
import { useLanguage } from '../language.jsx'

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="section about">
      <h2>{t.about.title}</h2>
      <div className="grid three">
        <div>
          <h3>{t.about.whatTitle}</h3>
          <p>{t.about.what}</p>
          <p>{t.about.status}</p>
        </div>
        <div>
          <h3>{t.about.adviceTitle}</h3>
          <p>{t.about.pauNote}</p>
          <p>{t.about.check}</p>
        </div>
        <div>
          <h3>{t.about.whoTitle}</h3>
          <p>
            <Fill value={business.operator} />
            <br />
            <Fill value={business.address} />
          </p>
        </div>
      </div>
    </section>
  )
}
