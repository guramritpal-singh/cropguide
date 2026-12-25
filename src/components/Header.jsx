import { useState } from 'react'
import Logo from './Logo.jsx'
import { links } from '../data/business.js'

export default function Header({ path }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <Logo />
      <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        Menu
      </button>
      <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
        {links.map((link) => (
          <a
            key={link.path}
            href={`#${link.path}`}
            aria-current={link.path === path ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {link.title}
          </a>
        ))}
      </nav>
      <a className="btn" href="#/contact">
        Get an account
      </a>
    </header>
  )
}
