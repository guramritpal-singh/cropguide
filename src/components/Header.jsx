import { useEffect, useRef } from 'react'
import LanguageSwitch from './LanguageSwitch.jsx'
import Logo from './Logo.jsx'
import { sections } from '../data/business.js'
import { useLanguage } from '../language.jsx'

export default function Header({ current }) {
  const nav = useRef(null)
  const { lang, t } = useLanguage()

  // On a narrow screen the links scroll sideways: keep the current one in sight.
  useEffect(() => {
    const link = nav.current.querySelector('[aria-current]')
    const left = link ? link.offsetLeft - (nav.current.clientWidth - link.offsetWidth) / 2 : 0
    nav.current.scrollTo({ left })
  }, [current, lang])

  return (
    <header className="header">
      <Logo />
      <nav className="nav" aria-label={t.header.navLabel} ref={nav}>
        {sections.map((id) => (
          <a key={id} href={`#${id}`} aria-current={id === current ? 'true' : undefined}>
            {t.nav[id]}
          </a>
        ))}
      </nav>
      <LanguageSwitch />
      <a className="btn" href="#contact">
        {t.header.account}
      </a>
    </header>
  )
}
