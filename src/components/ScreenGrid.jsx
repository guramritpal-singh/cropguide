import { useRef } from 'react'
import { screens } from '../data/business.js'
import { useLanguage } from '../language.jsx'

// A row of phones that scrolls sideways: by touch, trackpad, arrow keys or the two buttons.
export default function ScreenGrid() {
  const { lang, t } = useLanguage()
  const row = useRef(null)

  const step = (direction) => {
    const [first, second] = row.current.querySelectorAll('li')
    row.current.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) })
  }

  return (
    <>
      <div className="screens" role="region" aria-label={t.how.screensTitle} tabIndex="0" ref={row}>
        <ul>
          {screens.map((name) => (
            <li key={name}>
              <div className="phone">
                <img
                  src={`./screens/${lang}-${name}.webp`}
                  alt={t.screens[name].alt}
                  width="540"
                  height="1114"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h4>{t.screens[name].title}</h4>
              <p>{t.screens[name].text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="screens-foot">
        <p>{t.how.demoNote}</p>
        <div className="arrows">
          <button type="button" aria-label={t.how.previous} onClick={() => step(-1)}>
            ←
          </button>
          <button type="button" aria-label={t.how.next} onClick={() => step(1)}>
            →
          </button>
        </div>
      </div>
    </>
  )
}
