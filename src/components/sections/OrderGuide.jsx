import { ArrowUpRight } from 'lucide-react'
import { QuoteButton } from '../ui/QuoteButton'

const steps = [
  ['Choose a product', 'Tell us what to print, the size and how many you need. Include your deadline if it’s for an event.'],
  ['Share the artwork', 'Attach your file in WhatsApp or email, or describe the design you have in mind.'],
  ['Confirm the details', 'Check the artwork, price and collection date with us before confirming your order.'],
]

export function OrderGuide() {
  return (
    <div className="guide">
      <section className="wrap instructions" id="ordering" aria-labelledby="ordering-title">
        <div>
          <h2 id="ordering-title">How to order</h2>
          <QuoteButton className="btn btn-blue mt-7">Get a quote <ArrowUpRight size={19}/></QuoteButton>
        </div>
        <ol>
          {steps.map(([title, body], index) => (
            <li key={title}>
              <span>{index + 1}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
