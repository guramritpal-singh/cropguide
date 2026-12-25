import { Fill, PlayLink } from '../components'
import { legalPath } from '../components/legalPath.js'
import { business } from '../data/business.js'
import { useLanguage } from '../language.jsx'

export default function Contact() {
  const { lang, t } = useLanguage()
  const [read, privacy, orSee, remove, end] = t.contact.data

  return (
    <section id="contact" className="section">
      <h2>{t.contact.title}</h2>
      <div className="grid three">
        <div>
          <h3>{t.contact.askTitle}</h3>
          <p>{t.contact.ask}</p>
          <p>
            <a className="btn" href={`mailto:${business.email}?subject=${encodeURIComponent(t.contact.mailSubject)}`}>
              {t.contact.button}
            </a>
          </p>
        </div>
        <div>
          <h3>{t.contact.emailTitle}</h3>
          <p>
            <Fill value={business.email} />
          </p>
          <PlayLink />
        </div>
        <div>
          <h3>{t.contact.dataTitle}</h3>
          <p>
            {read} <a href={legalPath(lang, 'privacy')}>{privacy}</a>
            {orSee} <a href={legalPath(lang, 'delete-account')}>{remove}</a>
            {end}
          </p>
        </div>
      </div>
    </section>
  )
}
