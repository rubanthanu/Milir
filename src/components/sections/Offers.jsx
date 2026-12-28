'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { offerCode } from '../../lib/offers'
import { useOffers } from '../offers/OfferProvider'
import { OfferTicket } from '../offers/OfferTicket'
import { QuoteButton } from '../ui/QuoteButton'

export function Offers() {
  const { active, today, refresh } = useOffers()
  const [expanded, setExpanded] = useState(false)
  const [requested, setRequested] = useState('')
  const section = useRef(null)
  const ready = Boolean(today)

  useEffect(() => {
    if (!ready) return
    const code = new URLSearchParams(window.location.search).get('offer')
    if (code) setRequested(code.toUpperCase())
    // Offers load above both sections and can move the admin's preview links off target.
    const anchor = location.hash.slice(1)
    if (['services', 'work', 'offers'].includes(anchor) || (code && !anchor)) {
      const frame = requestAnimationFrame(() => {
        const target = anchor ? document.getElementById(anchor) : section.current
        target?.scrollIntoView({ behavior: 'instant' })
      })
      return () => cancelAnimationFrame(frame)
    }
  }, [ready])

  const selected = active.find(offer => offerCode(offer.id) === requested)
  const ordered = selected ? [selected, ...active.filter(offer => offer !== selected)] : active
  if (!ready || (!ordered.length && !requested)) return null
  const Arrow = expanded ? ArrowUp : ArrowDown

  return (
    <section className="wrap offers-section" id="offers" ref={section} aria-label="Current offers">
      {requested && !selected && (
        <div className="offer-unavailable" role="status">
          That offer is no longer available.
          <QuoteButton className="text-action">Get a quote</QuoteButton>
        </div>
      )}
      <div id="offer-list">
        {(expanded ? ordered : ordered.slice(0, 1)).map(offer => (
          <OfferTicket key={offer.id} offer={offer} onExpire={refresh}/>
        ))}
      </div>
      {ordered.length > 1 && (
        <div className="flex justify-end">
          <button className="text-action offer-more" aria-expanded={expanded} aria-controls="offer-list"
            onClick={() => {
              if (expanded) section.current.scrollIntoView({ block: 'start' })
              setExpanded(!expanded)
            }}>
            {expanded ? 'Show less' : ordered.length === 2 ? 'View both offers' : 'View all offers (' + ordered.length + ')'}
            <Arrow size={17}/>
          </button>
        </div>
      )}
    </section>
  )
}
