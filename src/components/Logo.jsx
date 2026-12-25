import { business } from '../data/business.js'
import { useLanguage } from '../language.jsx'

// Both names always show, the one in the chosen language first.
export default function Logo() {
  const { lang } = useLanguage()
  const names = [
    ['en', business.name],
    ['pa', business.punjabiName],
  ]
  if (lang === 'pa') names.reverse()

  return (
    <a className="logo" href="#top">
      <img src="assets/icon.png" alt="" width="42" height="42" />
      <span className="wordmark">
        {names.map(([code, name]) => (
          <span key={code} lang={code}>
            {name}
          </span>
        ))}
      </span>
    </a>
  )
}
