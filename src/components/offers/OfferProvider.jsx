'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { listOffers, saveOffer, subscribeToOffers } from '../../lib/offerStore'
import { addDays, liveOffers, todayInJaffna } from '../../lib/offers'

const OfferContext = createContext(null)

export function OfferProvider({ children }) {
  const [offers, setOffers] = useState([])
  const [today, setToday] = useState('')
  const [error, setError] = useState('')
  const version = useRef(0)

  const refresh = useCallback(async () => {
    const request = ++version.current
    try {
      const data = await listOffers()
      if (request !== version.current) return
      setOffers(data)
      setError('')
    } catch {
      if (request !== version.current) return
      setOffers([])
      setError('Could not access offers. Allow site storage in this browser and try again.')
    }
    setToday(todayInJaffna())
  }, [])

  useEffect(() => {
    refresh()
    const unsubscribe = subscribeToOffers(refresh)
    return () => {
      version.current++
      unsubscribe()
    }
  }, [refresh])

  useEffect(() => {
    if (!today) return
    const midnight = Date.parse(addDays(today, 1) + 'T00:00:00+05:30')
    const timer = setTimeout(refresh, Math.max(0, midnight - Date.now() + 50))
    return () => clearTimeout(timer)
  }, [today, refresh])

  const active = useMemo(() => liveOffers(offers, today), [offers, today])

  async function save(offer) {
    await saveOffer(offer)
    await refresh()
  }

  return (
    <OfferContext.Provider value={{ offers, active, today, error, refresh, save }}>
      {children}
    </OfferContext.Provider>
  )
}

export function useOffers() {
  return useContext(OfferContext)
}
