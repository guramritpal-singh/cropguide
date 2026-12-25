import { Fill, PageHead } from '../components'
import { business, pauNote } from '../data/business.js'

export default function About() {
  return (
    <>
      <PageHead title="About">
        {business.name} (<span lang="pa">{business.punjabiName}</span>) is a crop calendar and advice service for farmers in Punjab, India.
      </PageHead>
      <div className="section grid three">
        <div>
          <h2 className="card-title">What it is</h2>
          <p>Farmers use the Android app. It plans a crop’s tasks from the sowing date, shows what to do today, and takes questions to human experts or an AI helper. The service’s staff answer and manage it on a website.</p>
          <p>The app is in testing and is not yet on Google Play. It shows no advertising, and your data is not sold.</p>
        </div>
        <div>
          <h2 className="card-title">About the advice</h2>
          <p>{pauNote}</p>
          <p>Check doses on the product label, and ask an expert when unsure.</p>
        </div>
        <div>
          <h2 className="card-title">Who runs it</h2>
          <p>
            <Fill value={business.operator} />
            <br />
            <Fill value={business.address} />
          </p>
          <p>
            <a href="./privacy/">Privacy policy</a>
            <br />
            <a href="./delete-account/">Delete your account</a>
          </p>
        </div>
      </div>
    </>
  )
}
