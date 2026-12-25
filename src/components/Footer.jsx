import Fill from './Fill.jsx'
import Logo from './Logo.jsx'
import { business, legalLinks, links, pauNote } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <h2>Get in touch</h2>
        <div>
          <p>
            Run by: <Fill value={business.operator} />
          </p>
          <address>
            <Fill value={business.address} />
          </address>
          <p>
            Email:{' '}
            <a href={`mailto:${business.email}`}>
              <Fill value={business.email} />
            </a>
          </p>
        </div>
        <div />
        <Logo />
        <nav aria-label="Footer">
          {links.map((link) => (
            <a key={link.path} href={`#${link.path}`}>
              {link.title}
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
      <p className="footnote">{pauNote}</p>
    </footer>
  )
}
