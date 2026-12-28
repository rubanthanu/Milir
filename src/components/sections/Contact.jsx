import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { email, googleMaps, googleMapsEmbed, instagram, international, phone } from '../../data/contact'
import { whatsapp } from '../../lib/quoteLinks'
import { WhatsApp } from '../ui/WhatsApp'
import { Feedback } from '../feedback/Feedback'
import { FeedbackProvider } from '../feedback/FeedbackProvider'

export function Contact() {
  return (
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
      <FeedbackProvider><Feedback /></FeedbackProvider>
      <iframe
        className="studio-map"
        title="Milir Designs in Thirunelvely, Jaffna on Google Maps"
        src={googleMapsEmbed}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </section>
  )
}
