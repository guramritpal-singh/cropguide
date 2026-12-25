export default function FeatureGrid({ items }) {
  return (
    <div className="grid cards">
      {items.map(({ title, text }) => (
        <article key={title} className="card feature">
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  )
}
