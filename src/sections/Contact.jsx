import { Fill, PlayLink } from '../components'
import { business } from '../data/business.js'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <div className="grid three">
        <div>
          <h3>Ask for an account</h3>
          <p>Email us with your name, your village and a phone number where we can reach you.</p>
          <p>
            <a className="btn" href={`mailto:${business.email}?subject=Crop%20Guide%20account`}>
              Email us
            </a>
          </p>
        </div>
        <div>
          <h3>Email</h3>
          <p>
            <Fill value={business.email} />
          </p>
          <PlayLink />
        </div>
        <div>
          <h3>Your account and data</h3>
          <p>
            Read the <a href="./privacy/">privacy policy</a>, or see how to <a href="./delete-account/">delete your account</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
