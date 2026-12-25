import { useEffect, useState } from 'react'

// "#main" is the skip link, not a route: a reload with it in the address shows Home.
const read = () => (window.location.hash === '#main' ? '' : window.location.hash.replace(/^#/, '')) || '/'

export default function useHashRoute() {
  const [path, setPath] = useState(read)

  useEffect(() => {
    const onChange = () => {
      if (window.location.hash === '#main') return // skip link, not a route
      setPath(read())
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return path
}
