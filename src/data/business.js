// Facts that are the same in every language. All the words are in content/pa.js and
// content/en.js. The privacy and account-deletion pages are separate static files in public/.

// Values written as [[...]] are still missing. The site shows them highlighted.
export const business = {
  name: 'Crop Guide',
  punjabiName: 'ਫ਼ਸਲ ਗਾਈਡ',
  operator: 'Guramritpal Deogan',
  email: 'contact@cropguide.app',
  address: '[[POSTAL ADDRESS]]',
  // Set to the app's Google Play address once it is published. While empty, the site says "Coming to Google Play".
  playUrl: '',
}

// The sections of the page, in order. Each id is also the anchor in the address.
export const sections = ['features', 'how-it-works', 'about', 'contact']

// The main screens, in order. Each has words under `screens` in the content files, and one
// picture per language: public/screens/pa-<name>.webp and en-<name>.webp, 540 x 1114.
export const screens = ['today', 'crop', 'guide', 'weather', 'fields', 'ask', 'notifications']
