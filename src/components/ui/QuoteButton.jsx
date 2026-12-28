'use client'

import { Plus } from 'lucide-react'
import { useServices } from '../services/ServiceProvider'
import { useQuote } from './QuoteProvider'

export function QuoteButton({ serviceId, details, children, ...props }) {
  const openQuote = useQuote()
  const { allServices } = useServices()
  if (serviceId && !allServices.some(item => item.id === serviceId)) return null
  return (
    <button {...props} onClick={() => openQuote(serviceId, details)}>
      {children}
    </button>
  )
}

export function ServiceHotspot({ id, x, y }) {
  const { allServices } = useServices()
  const item = allServices.find(service => service.id === id)
  if (!item) return null
  return (
    <QuoteButton className="hotspot group" style={{ left: x + '%', top: y + '%' }}
      aria-label={'Get a quote for ' + item.title} serviceId={id}>
      <span className="hotspot-circle"><Plus size={19} strokeWidth={2.4}/></span>
      <span className="hotspot-label" aria-hidden="true">{item.title}</span>
    </QuoteButton>
  )
}
