// All the words on the website are here. The privacy and account-deletion pages are
// separate static files in public/ and are edited there.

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

export const tagline = 'A crop calendar and advice app for farmers in Punjab, India.'

export const pauNote =
  'Advice in Crop Guide takes Punjab Agricultural University (PAU) recommendations as its source. ' +
  'The crop dates are a draft and have not yet been checked by PAU.'

export const hero = {
  title: ['Know what', 'your crop', 'needs today'],
  text: 'Crop Guide is for farmers in Punjab, India. It plans your season from the day you sow and tells you what to do and when, in Punjabi or English, on your Android phone.',
}

export const benefits = [
  { title: 'Today’s work first', text: 'Open the app and see what is overdue, due now and coming up for each crop. Mark each task done or skipped.' },
  { title: 'A calendar from your sowing date', text: 'Enter the day the seed went into the ground and the app plans the season’s tasks.' },
  { title: 'Punjabi or English', text: 'Read the whole app in the language you prefer, and switch at any time.' },
  { title: 'Works without a network', text: 'What the app has loaded stays on your phone. Tasks you mark are sent when the connection returns. Some things, such as asking a question, need a connection.' },
]

export const steps = [
  ['Get an account from us', 'There is no self sign-up. Ask us, and an administrator creates your account.'],
  ['Add your field and sowing date', 'Choose the field, crop and variety, then the day you sowed.'],
  ['Follow Today', 'Do the tasks as they come due, and ask when you are not sure.'],
]

export const features = [
  { title: 'Today', text: 'What to do today for each crop, with buttons to mark a task done or skipped.' },
  { title: 'Season task calendar', text: 'Every task for the season, counted from your sowing date.' },
  { title: 'Crop guide and crop cycle', text: 'Each stage of the crop and its work, and the whole season on one page.' },
  { title: 'Weather', text: 'The forecast for the district where your field is, and notices on tasks when the weather matters.' },
  { title: 'Fields and crops', text: 'Keep a record of your fields and what is growing, or grew, on each.' },
  { title: 'Harvest and wheat water', text: 'Record the harvest, and for wheat, the irrigation you have given and rain near your field.' },
  { title: 'Notes and photos', text: 'Record what you see in the field, in your own words or with a picture.' },
  { title: 'Ask an expert', text: 'Send a question, note or photo to a human expert. Some questions are answered by the AI Expert, a computer program; those answers are marked.' },
  { title: 'Ask the AI helper', text: 'Type a question about your crop. Answers show their sources and a confidence score, and an answer that is not sure enough is held back.' },
  { title: 'Speak your question', text: 'Press the mic and say it in Punjabi or English, where your phone supports it.' },
  { title: 'Notifications', text: 'Reminders, alerts and answers in an inbox, and as phone notifications if you turn them on.' },
  { title: 'Offline first', text: 'Saved information opens without a network and syncs when you are connected.' },
]

// One card for each main screen. When there is a real screenshot, put the file in
// public/screens/ and set its path, for example screenshot: 'screens/today.png'.
export const screens = [
  { title: 'Today', text: 'Overdue, due now and coming up, crop by crop, with expert alerts for your district at the top.', screenshot: '', colors: ['#1f3d2b', '#d9a400'] },
  { title: 'Your crop', text: 'The season’s task calendar, the stage the crop is at, your questions and answers, and the harvest.', screenshot: '', colors: ['#3f6b45', '#f0d46a'] },
  { title: 'Crop guide', text: 'Stages and their work in days after sowing, opened at the stage your crop has reached.', screenshot: '', colors: ['#8a6d1d', '#e9e2bd'] },
  { title: 'Weather', text: 'Now and the next 7 days for each district where you have a field, with rain shown first.', screenshot: '', colors: ['#2f5a66', '#a9c6c0'] },
  { title: 'Fields and crops', text: 'Add fields, start a crop, and look back at what grew where.', screenshot: '', colors: ['#5b7a3a', '#d9a400'] },
  { title: 'Ask Crop Guide', text: 'Type or speak a question, and read the answer with its source and confidence.', screenshot: '', colors: ['#2b4c3a', '#8fae7f'] },
  { title: 'Notifications', text: 'An inbox of reminders, alerts and answers.', screenshot: '', colors: ['#7a5a00', '#f4f5f0'] },
]

export const links = [
  { path: '/', title: 'Home' },
  { path: '/features', title: 'Features' },
  { path: '/how-it-works', title: 'How it works' },
  { path: '/about', title: 'About' },
  { path: '/contact', title: 'Contact' },
]

// Static pages in public/, not routes of this app.
export const legalLinks = [
  { href: './privacy/', title: 'Privacy policy' },
  { href: './delete-account/', title: 'Delete your account' },
  { href: './pa/privacy/', title: 'ਪਰਦੇਦਾਰੀ ਨੀਤੀ', lang: 'pa' },
  { href: './pa/delete-account/', title: 'ਆਪਣਾ ਖਾਤਾ ਮਿਟਾਓ', lang: 'pa' },
]
