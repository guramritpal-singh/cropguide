// Facts that are the same in every language. All the words are in content/pa.js and
// content/en.js. The privacy and account-deletion pages are separate static files in public/.

// Values written as [[...]] are still missing. The site shows them highlighted.
export const business = {
  name: 'Crop Guide',
  punjabiName: 'ਫ਼ਸਲ ਗਾਈਡ',
  operator: 'Guramritpal Deogan',
  email: '[[CONTACT EMAIL]]',
  address: '[[POSTAL ADDRESS]]',
  // Set to the app's Google Play address once it is published. While empty, the site says "Coming to Google Play".
  playUrl: '',
}

// The sections of the page, in order. Each id is also the anchor in the address.
export const sections = ['features', 'how-it-works', 'about', 'contact']

// One card for each main screen; its words are under `screens` in the content files.
// When there is a real screenshot, put the file in public/screens/ and set its path,
// for example screenshot: 'screens/today.png'.
export const screens = [
  { id: 'today', screenshot: '', colors: ['#1f3d2b', '#d9a400'] },
  { id: 'crop', screenshot: '', colors: ['#3f6b45', '#f0d46a'] },
  { id: 'guide', screenshot: '', colors: ['#8a6d1d', '#e9e2bd'] },
  { id: 'weather', screenshot: '', colors: ['#2f5a66', '#a9c6c0'] },
  { id: 'fields', screenshot: '', colors: ['#5b7a3a', '#d9a400'] },
  { id: 'ask', screenshot: '', colors: ['#2b4c3a', '#8fae7f'] },
  { id: 'notifications', screenshot: '', colors: ['#7a5a00', '#f4f5f0'] },
]
