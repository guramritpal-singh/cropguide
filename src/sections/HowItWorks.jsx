import { ScreenGrid, Steps } from '../components'

export default function HowItWorks() {
  return (
    <section id="how-it-works">
      <div className="section band">
        <h2>How it works</h2>
        <Steps />
      </div>
      <div className="section">
        <h3 className="subhead">The main screens</h3>
        <ScreenGrid />
      </div>
    </section>
  )
}
