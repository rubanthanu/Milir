import { Plus } from 'lucide-react'

const questions = [
  ['What file should I send?', 'For documents and finished layouts, a PDF helps preserve the spacing and fonts. For photo gifts, send the original image at full resolution so we can check the crop and clarity.'],
  ['How do I ask about a single gift?', 'Choose a quantity of one and tell us what you’d like on your mug, T-shirt or photo frame. We’ll confirm availability and price for that item.'],
  ['Can you print my dissertation and bind it?', 'Yes. Send the PDF and tell us the number of copies, which pages need colour and the wording for the cover. Include any binding instructions from your university.'],
  ['How much will my order cost?', 'Prices depend on the size, quantity, material and design work. Choose a service and request a quote for your order.'],
  ['When can I collect my order?', 'Contact us with your order details and the date you need it. We’ll confirm the timing and collection details with you.'],
]

export function FAQ() {
  return (
    <section className="wrap instructions" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Print questions</h2>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question} name="question">
            <summary>{question}<Plus aria-hidden="true" size={23}/></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
