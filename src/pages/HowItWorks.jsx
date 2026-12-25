import { PageHead, ScreenGrid, Steps } from '../components'

export default function HowItWorks() {
  return (
    <>
      <PageHead title="How it works">Three steps to start, and the main screens you will use.</PageHead>
      <div className="section">
        <ScreenGrid />
      </div>
      <Steps />
    </>
  )
}
