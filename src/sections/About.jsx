import { Fill } from '../components'
import { business, pauNote } from '../data/business.js'

export default function About() {
  return (
    <section id="about" className="section about">
      <h2>About</h2>
      <div className="grid three">
        <div>
          <h3>What it is</h3>
          <p>Farmers use the Android app to plan a crop, see what to do today, and take questions to human experts or an AI helper. The service’s staff answer and manage it on a website.</p>
          <p>The app is in testing and is not yet on Google Play. It shows no advertising, and your data is not sold.</p>
        </div>
        <div>
          <h3>About the advice</h3>
          <p>{pauNote}</p>
          <p>Check doses on the product label, and ask an expert when unsure.</p>
        </div>
        <div>
          <h3>Who runs it</h3>
          <p>
            <Fill value={business.operator} />
            <br />
            <Fill value={business.address} />
          </p>
        </div>
      </div>
    </section>
  )
}
