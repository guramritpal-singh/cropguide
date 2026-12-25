// Fails if the Punjabi and English words do not have the same keys (and list lengths), or
// if index.html, which is shown before JavaScript runs, no longer matches them.
import { readFileSync } from 'node:fs'
import en from '../src/data/content/en.js'
import pa from '../src/data/content/pa.js'

const shape = (value, path = '') =>
  value !== null && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => shape(child, path ? `${path}.${key}` : key))
    : [typeof value === 'string' && value.trim() ? path : `${path} (empty)`]

const problems = []
const keys = { en: new Set(shape(en)), pa: new Set(shape(pa)) }
for (const [have, lack] of [['en', 'pa'], ['pa', 'en']]) {
  for (const key of keys[have]) if (!keys[lack].has(key)) problems.push(`${lack}.js lacks ${key}`)
}
for (const [lang, set] of Object.entries(keys)) {
  for (const key of set) if (key.endsWith(' (empty)')) problems.push(`${lang}.js: ${key}`)
}

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8').replace(/\s+/g, ' ')
const inHtml = [pa.meta.title, pa.meta.description, pa.noscript.text, ...pa.noscript.links, en.noscript.text, ...en.noscript.links]
for (const text of inHtml) if (!html.includes(text)) problems.push(`index.html lacks: ${text}`)

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`content: ${keys.pa.size} strings in each language`)
