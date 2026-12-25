import { useLanguage } from '../language.jsx'

// Each language is named in itself.
const names = [
  ['pa', 'ਪੰਜਾਬੀ'],
  ['en', 'English'],
]

export default function LanguageSwitch() {
  const { lang, choose, t } = useLanguage()

  return (
    <div className="lang-switch" role="group" aria-label={t.header.languageLabel}>
      {names.map(([code, name]) => (
        <button key={code} type="button" lang={code} aria-pressed={code === lang} onClick={() => choose(code)}>
          {name}
        </button>
      ))}
    </div>
  )
}
