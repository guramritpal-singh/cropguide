import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import en from './data/content/en.js'
import pa from './data/content/pa.js'

const content = { pa, en }
const KEY = 'crop-guide-language'
const fromUrl = () => new URLSearchParams(window.location.search).get('lang')

function remember(lang) {
  try {
    window.localStorage.setItem(KEY, lang)
  } catch {
    // Storage is blocked: the choice lasts for this visit only.
  }
}

function stored() {
  try {
    return window.localStorage.getItem(KEY)
  } catch {
    return null
  }
}

function describe(lang) {
  const { title, description } = content[lang].meta
  document.documentElement.lang = lang
  document.title = title
  for (const name of ['name="description"', 'property="og:description"']) {
    document.querySelector(`meta[${name}]`)?.setAttribute('content', description)
  }
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
}

// Called once before the first render. The address wins, then the stored choice, then Punjabi.
export function startLanguage() {
  const asked = fromUrl()
  const lang = content[asked] ? asked : content[stored()] ? stored() : 'pa'
  if (content[asked]) remember(asked)
  describe(lang)
  return lang
}

// The section under the header, and how far through it the reader is.
function readingPlace() {
  if (window.scrollY === 0) return null
  const line = document.querySelector('.header').offsetHeight
  const section = [...document.querySelectorAll('main > section')].findLast((s) => s.getBoundingClientRect().top <= line + 1)
  if (!section) return null
  const { top, height } = section.getBoundingClientRect()
  return { section, through: (line - top) / height }
}

const Language = createContext(null)
export const useLanguage = () => useContext(Language)

export function LanguageProvider({ initial, children }) {
  const [lang, setLang] = useState(initial)
  const place = useRef(null)

  const choose = (next) => {
    if (next === lang) return
    place.current = readingPlace()
    remember(next)
    // Otherwise an old ?lang= in the address would win again on reload.
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next)
      window.history.replaceState(null, '', url)
    }
    setLang(next)
  }

  // The two languages differ in length, so scroll back to the same place in the section.
  useLayoutEffect(() => {
    describe(lang)
    if (!place.current) return
    const { section, through } = place.current
    place.current = null
    const { top, height } = section.getBoundingClientRect()
    const line = document.querySelector('.header').offsetHeight
    window.scrollTo({ top: window.scrollY + top + through * height - line, behavior: 'instant' })
  }, [lang])

  return <Language value={{ lang, choose, t: content[lang] }}>{children}</Language>
}
