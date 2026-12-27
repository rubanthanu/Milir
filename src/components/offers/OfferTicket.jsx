import { useState } from 'react'
import { useServices } from '../services/ServiceProvider'
import { PreviewImage } from '../ui/PreviewImage'
import { studioImage } from '../../lib/services'
import { Expand, Tag } from 'lucide-react'
import { formatDay, offerState, offerWhatsApp, priceLabel, todayInJaffna } from '../../lib/offers'
import { WhatsApp } from '../ui/WhatsApp'
import { OfferDialog } from './OfferDialog'

export function OfferImage({ offer, alt = '' }) {
  const { allServices } = useServices()
  const service = allServices.find(item => item.id === offer.service_id)
  const { artwork } = offer
  return <PreviewImage source={artwork || service?.image || studioImage} alt={alt}
    className={artwork && typeof artwork !== 'string' ? 'poster' : ''}/>
}

export function OfferTicket({ offer, onExpire, preview = false }) {
  const [open, setOpen] = useState(false)
  const label = offer.sample ? 'Sample offer' : 'Offer'
  const action = <><WhatsApp size={20} /> Ask on WhatsApp</>

  return (
    <article className="offer-ticket">
      {preview ? (
        <div className="offer-art"><OfferImage offer={offer}/></div>
      ) : (
        <button className="offer-art" aria-label={'View artwork for ' + offer.title} onClick={() => setOpen(true)}>
          <OfferImage offer={offer} />
          <span className="offer-expand"><Expand size={16}/></span>
        </button>
      )}
      <div className="offer-copy">
        <p className="offer-date"><Tag size={15} aria-hidden="true"/>{label} · Ends {formatDay(offer.ends_on)}</p>
        <h3>{offer.title || 'Offer title'}</h3>
        <p>{offer.description || 'What’s included in this offer?'}</p>
      </div>
      <div className="offer-stub">
        <strong>{priceLabel(offer.price_lkr)}</strong>
        {preview ? <span className="btn btn-blue">{action}</span> : (
          <a className="btn btn-blue" href={offerWhatsApp(offer)} target="_blank" rel="noopener noreferrer"
            aria-label={'Ask on WhatsApp about ' + offer.title}
            onClick={event => {
              if (offerState(offer, todayInJaffna()) !== 'live') {
                event.preventDefault()
                onExpire()
              }
            }}>{action}</a>
        )}
      </div>
      {open && <OfferDialog title={offer.title} onClose={() => setOpen(false)}>
        <div className="offer-full-image"><OfferImage offer={offer} alt={offer.title}/></div>
      </OfferDialog>}
    </article>
  )
}
