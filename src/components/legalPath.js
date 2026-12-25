// The privacy and account-deletion pages are static files, one folder per language.
export const legalPath = (lang, page) => (lang === 'pa' ? `./pa/${page}/` : `./${page}/`)
