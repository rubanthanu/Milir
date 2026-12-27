import { offerMessage } from '../../lib/offers'
import { WhatsApp } from '../ui/WhatsApp'
import { OfferTicket } from './OfferTicket'

export function OfferProof({ offer }) {
  return (
    <div className="offer-proof">
      <h3 className="proof-label">Website preview</h3>
      <OfferTicket offer={offer} preview />
      <h3 className="proof-label"><WhatsApp size={17} /> WhatsApp draft</h3>
      <p className="proof-draft">{offerMessage(offer)}</p>
      {!offer.id && <small>The offer code will be added when you save.</small>}
    </div>
  )
}
