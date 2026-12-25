import { useEffect, useRef } from 'react'
import Logo from './Logo.jsx'
import { links } from '../data/business.js'

export default function Header({ current }) {
  const nav = useRef(null)

  // On a narrow screen the links scroll sideways: keep the current one in sight.
  useEffect(() => {
    const link = nav.current.querySelector('[aria-current]')
    const left = link ? link.offsetLeft - (nav.current.clientWidth - link.offsetWidth) / 2 : 0
    nav.current.scrollTo({ left })
  }, [current])

  return (
    <header className="header">
      <Logo />
      <nav className="nav" aria-label="Main" ref={nav}>
        {links.map(({ id, title }) => (
          <a key={id} href={`#${id}`} aria-current={id === current ? 'true' : undefined}>
            {title}
          </a>
        ))}
      </nav>
      <a className="btn" href="#contact">
        Get an account
      </a>
    </header>
  )
}
