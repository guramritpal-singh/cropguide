import { useNames } from './useNames.js'

// Both names always show, the one in the chosen language first.
export default function Logo() {
  const names = useNames()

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
