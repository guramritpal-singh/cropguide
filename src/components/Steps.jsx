import { useLanguage } from '../language.jsx'

export default function Steps() {
  const { t } = useLanguage()

  return (
    <ol className="grid steps">
      {t.how.steps.map(({ title, text }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  )
}
