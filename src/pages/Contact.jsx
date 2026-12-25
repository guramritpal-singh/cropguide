import { Fill, PageHead, PlayLink } from '../components'
import { business } from '../data/business.js'

export default function Contact() {
  return (
    <>
      <PageHead title="Contact">Ask for an account, or ask us about the app.</PageHead>
      <div className="section grid three">
        <div>
          <h2 className="card-title">Ask for an account</h2>
          <p>There is no self sign-up: an administrator creates each account. Email us with your name, your village and a phone number where we can reach you.</p>
          <p>
            <a className="btn" href={`mailto:${business.email}?subject=Crop%20Guide%20account`}>
              Email us
            </a>
          </p>
        </div>
        <div>
          <h2 className="card-title">Email and address</h2>
          <p>
            <Fill value={business.email} />
          </p>
          <p>
            <Fill value={business.operator} />
            <br />
            <Fill value={business.address} />
          </p>
        </div>
        <div>
          <h2 className="card-title">Your account and data</h2>
          <p>
            Read the <a href="./privacy/">privacy policy</a>, or see how to <a href="./delete-account/">delete your account</a>.
          </p>
          <PlayLink />
        </div>
      </div>
    </>
  )
}
