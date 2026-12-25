import { business } from '../data/business.js'

export default function Logo() {
  return (
    <a className="logo" href="#top">
      <img src="assets/icon.png" alt="" width="42" height="42" />
      <span>
        {business.name}
        <br />
        <span lang="pa">{business.punjabiName}</span>
      </span>
    </a>
  )
}
