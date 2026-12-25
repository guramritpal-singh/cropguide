import { business } from '../data/business.js'
import { useLanguage } from '../language.jsx'

// Both of the app's names as [language code, name], the one in the chosen language first.
export function useNames() {
  const { lang } = useLanguage()
  const names = [
    ['en', business.name],
    ['pa', business.punjabiName],
  ]
  return lang === 'pa' ? names.reverse() : names
}
