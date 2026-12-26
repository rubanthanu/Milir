import { ArrowUp, ArrowUpRight, Instagram, Mail, MapPin, Phone, Plus } from 'lucide-react'
import { email, googleMaps, instagram, phone, international, whatsapp } from './catalog'
import { Logo, WhatsApp } from './Brand'

export function About({quote}) {
  return (
    <section className="wrap two-column about" id="about" aria-labelledby="about-title">
      <img src="/images/proof.webp" loading="lazy" alt="A pair of hands checking a palm print beside ink swatches" width="764" height="508"/>
      <div>
        <h2 id="about-title">Milir Design, <br/>here in Jaffna.</h2>
        <p className="body-copy">We’re a graphic design and print studio in Thirunelvely. We print family photos, mugs and T-shirts, as well as banners, ID cards and everyday documents.</p>
        <p className="body-copy">Have the words but no artwork yet? Send us a sketch or a reference, and we can design it with you.</p>
        <button className="text-action" onClick={() => quote('design')}>Ask about graphic design <ArrowUpRight size={19}/></button>
      </div>
    </section>
  )
}

const steps = [
  ['Choose a product', 'Tell us what to print, the size and how many you need. Include your deadline if it’s for an event.'],
  ['Share the artwork', 'Attach your file in WhatsApp or email, or describe the design you have in mind.'],
  ['Confirm the details', 'Check the artwork, price and collection date with us before confirming your order.'],
]
const questions = [
  ['What file should I send?', 'For documents and finished layouts, a PDF helps preserve the spacing and fonts. For photo gifts, send the original image at full resolution so we can check the crop and clarity.'],
  ['How do I ask about a single gift?', 'Choose a quantity of one and tell us what you’d like on your mug, T-shirt or photo frame. We’ll confirm availability and price for that item.'],
  ['Can you print my dissertation and bind it?', 'Yes. Send the PDF and tell us the number of copies, which pages need colour and the wording for the cover. Include any binding instructions from your university.'],
  ['How much will my order cost?', 'Prices depend on the size, quantity, material and design work. Choose a service and request a quote for your order.'],
  ['When can I collect my order?', 'Contact us with your order details and the date you need it. We’ll confirm the timing and collection details with you.'],
]

export function OrderGuide({quote}) {
  return (
    <div className="guide">
      <section className="wrap instructions" id="ordering" aria-labelledby="ordering-title">
        <div>
          <h2 id="ordering-title">How to order</h2>
          <button className="btn btn-blue mt-7" onClick={() => quote()}>Get a quote <ArrowUpRight size={19}/></button>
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

export function Questions() {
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

export function Contact() {
  return (
    <div className="closing">
      <section className="wrap instructions" id="contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Talk to Milir</h2>
          <a href={googleMaps} target="_blank" rel="noopener noreferrer" className="studio-location">
            <MapPin size={20} aria-hidden="true"/>
            <span>Thirunelvely, Jaffna</span>
            <span>View on Google Maps <ArrowUpRight size={16} aria-hidden="true"/></span>
          </a>
        </div>
        <div className="contact-links">
          <a href={'tel:+' + international}><Phone />{phone}</a>
          <a href={'mailto:' + email}><Mail />{email}</a>
          <a href={whatsapp('Hi Milir Design! I’d like to discuss a print project.')} target="_blank" rel="noopener noreferrer"><WhatsApp/>WhatsApp us <ArrowUpRight size={18}/></a>
          <a href={instagram} target="_blank" rel="noopener noreferrer"><Instagram/>@milirdesign <ArrowUpRight size={18}/></a>
        </div>
      </section>
      <footer className="wrap flex flex-wrap items-center justify-between gap-6">
        <Logo light/>
        <small>© {new Date().getFullYear()} Milir Design</small>
        <a href="#home" className="inline-flex items-center gap-2 font-medium">Back to top <ArrowUp size={18}/></a>
      </footer>
    </div>
  )
}
