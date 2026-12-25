import { steps } from '../data/business.js'

export default function Steps() {
  return (
    <ol className="grid steps">
      {steps.map(([title, text]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  )
}
