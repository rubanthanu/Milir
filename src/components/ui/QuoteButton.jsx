'use client'

import { useQuote } from './QuoteProvider'

export function QuoteButton({ serviceId, details, children, ...props }) {
  const openQuote = useQuote()
  return (
    <button {...props} onClick={() => openQuote(serviceId, details)}>
      {children}
    </button>
  )
}
