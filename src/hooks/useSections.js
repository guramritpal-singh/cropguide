import { useEffect, useState } from 'react'
import { links } from '../data/business.js'

// Addresses from when the site had separate pages, such as #/features, become anchors.
// The sections are drawn by React, so the browser cannot scroll to one by itself on load.
function goToHash(onLoad) {
  const { hash, pathname, search } = window.location
  const old = hash.startsWith('#/')
  const id = hash.slice(old ? 2 : 1)
  if (old) window.history.replaceState(null, '', links.some((link) => link.id === id) ? `#${id}` : pathname + search)
  if (old || onLoad) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  if (old && !id) window.scrollTo({ top: 0, behavior: 'instant' })
}

// Returns the id of the section in view, or '' at the top of the page.
export default function useSections() {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    goToHash(true)
    const onHashChange = () => goToHash(false)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const sections = ['top', ...links.map((link) => link.id)].map((id) => document.getElementById(id))
    const inBand = new Set()
    let atEnd = false

    const update = () => {
      // The last sections can be too short to reach the band, so the end of the page
      // counts for the last one, unless the address names another that is on screen.
      if (atEnd) {
        const named = document.getElementById(window.location.hash.slice(1))
        const visible = sections.includes(named) && named.getBoundingClientRect().bottom > window.innerHeight / 3
        setCurrent(visible ? named.id : links.at(-1).id)
        return
      }
      const id = sections.findLast((section) => inBand.has(section))?.id
      if (id) setCurrent(id === 'top' ? '' : id)
    }

    // The band starts under the sticky header and ends 40% of the way down the screen.
    const band = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? inBand.add(entry.target) : inBand.delete(entry.target)))
        update()
      },
      { rootMargin: '-80px 0px -60% 0px' },
    )
    sections.forEach((section) => band.observe(section))

    const end = new IntersectionObserver(([entry]) => {
      atEnd = entry.isIntersecting
      update()
    })
    end.observe(document.getElementById('page-end'))

    window.addEventListener('hashchange', update)
    return () => {
      band.disconnect()
      end.disconnect()
      window.removeEventListener('hashchange', update)
    }
  }, [])

  return current
}
