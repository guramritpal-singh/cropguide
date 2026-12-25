export default function PageHead({ title, children, small }) {
  return (
    <div className="page-head">
      <h1 className={small ? 'small' : undefined}>{title}</h1>
      <p>{children}</p>
    </div>
  )
}
