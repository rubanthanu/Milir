'use client'

import { createContext, useCallback, useContext, useState } from 'react'
import { QuoteDialog } from './QuoteDialog'

const QuoteContext = createContext(null)

export function QuoteProvider({ children }) {
  const [request, setRequest] = useState(null)
  const openQuote = useCallback((id = '', details = '') => {
    setRequest({ id, details })
  }, [])

  return (
    <QuoteContext.Provider value={openQuote}>
      {children}
      {request && <QuoteDialog request={request} onClose={() => setRequest(null)} />}
    </QuoteContext.Provider>
  )
}

export function useQuote() {
  const openQuote = useContext(QuoteContext)
  if (!openQuote) throw new Error('useQuote requires a QuoteProvider')
  return openQuote
}
