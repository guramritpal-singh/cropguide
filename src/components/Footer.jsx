import Logo from './Logo.jsx'
import { legalLinks, links } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <Logo />
        <nav aria-label="Footer">
          {links.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>
              {title}
            </a>
          ))}
        </nav>
        <nav aria-label="Privacy and account">
          {legalLinks.map(({ href, title, lang }) => (
            <a key={href} href={href} lang={lang} hrefLang={lang}>
              {title}
            </a>
          ))}
        </nav>
      </div>
      <div id="page-end" />
    </footer>
  )
}
