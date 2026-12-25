// Shows a value from business.js, highlighted while it is still a [[placeholder]].
export default function Fill({ value }) {
  return value.startsWith('[[') ? <mark className="todo">{value}</mark> : value
}
