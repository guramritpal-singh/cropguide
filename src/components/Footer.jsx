import Logo from './Logo.jsx'
import { sections } from '../data/business.js'
import { useLanguage } from '../language.jsx'
import { legalPath } from './legalPath.js'

export default function Footer() {
  const { lang, t } = useLanguage()

  return (
    <footer className="footer">
      <div className="footer-grid">
        <Logo />
        <nav aria-label={t.footer.navLabel}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <nav aria-label={t.footer.legalLabel}>
          <a href={legalPath(lang, 'privacy')}>{t.footer.privacy}</a>
          <a href={legalPath(lang, 'delete-account')}>{t.footer.deleteAccount}</a>
        </nav>
      </div>
      <div id="page-end" />
    </footer>
  )
}
