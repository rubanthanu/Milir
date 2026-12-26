import { ArrowDown, Plus } from 'lucide-react'
import { services } from '../../data/catalog'
import { whatsapp } from '../../lib/quoteLinks'
import { QuoteButton } from '../ui/QuoteButton'
import { WhatsApp } from '../ui/WhatsApp'

const points = [
  ['shirts', 16.5, 45], ['frames', 76, 30], ['mugs', 81, 68.5], ['cards', 54, 88],
]

export function Hero() {
  return (
    <section className="hero overflow-hidden" aria-labelledby="intro">
      <div className="wrap hero-inner relative">
        <div className="hero-copy relative z-10">
          <h1 id="intro">We make<br />you <span className="shine">shine<svg className="rays" viewBox="0 0 68 62" aria-hidden="true">
            <path d="M5 30C7 21 12 6 15 4Q23 1 23 8L12 32Q8 35 5 30ZM23 38L48 13Q55 9 57 17Q58 20 53 24L28 43Q22 45 23 38ZM36 52L61 44Q69 43 67 51Q66 54 62 54L37 59Q31 58 36 52Z" />
          </svg></span><br />with prints.</h1>
          <p>Printing, graphic design and custom gifts from our studio in Thirunelvely, Jaffna.</p>
          <div className="hero-actions flex items-center">
            <a href="#services" className="btn btn-blue">Explore services <ArrowDown size={19} /></a>
            <a href={whatsapp('Hi Milir Design! I have a question about your printing services.')} target="_blank"
               rel="noopener noreferrer" className="btn btn-outline"><WhatsApp /> WhatsApp us</a>
          </div>
        </div>
        <div className="hero-photo" role="group" aria-label="Explore the featured products">
          <picture>
            <source media="(max-width: 700px)" srcSet="/images/milir-prints-small.webp"/>
            <img src="/images/milir-prints.webp" fetchPriority="high" width="1536" height="1024"
              alt="A framed Jaffna travel print, an Island Club T-shirt, a citrus mug and orange business cards."/>
          </picture>
          {points.map(([id, x, y]) => {
            const title = services.find(service => service.id === id).title
            return (
              <QuoteButton className="hotspot group" key={id} style={{left:x+'%',top:y+'%'}}
                aria-label={'Get a quote for ' + title} serviceId={id}>
                <span className="hotspot-circle"><Plus size={19} strokeWidth={2.4}/></span>
                <span className="hotspot-label" aria-hidden="true">{title}</span>
              </QuoteButton>
            )
          })}
        </div>
      </div>
    </section>
  )
}
