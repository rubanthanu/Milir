'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { buildCatalogue } from '../../lib/services'
import { deleteService, listChanges, saveService, subscribeToServices } from '../../lib/serviceStore'

const ServiceContext = createContext(null)

export function ServiceProvider({ children }) {
  const [catalogue, setCatalogue] = useState(buildCatalogue)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const version = useRef(0)

  const refresh = useCallback(async () => {
    const request = ++version.current
    try {
      const data = await listChanges()
      if (request !== version.current) return
      setCatalogue(buildCatalogue(data))
      setError('')
      setReady(true)
    } catch {
      if (request !== version.current) return
      setError('Could not load saved services. Allow site storage in this browser and try again.')
    }
  }, [])

  useEffect(() => {
    refresh()
    const unsubscribe = subscribeToServices(refresh)
    return () => {
      version.current++
      unsubscribe()
    }
  }, [refresh])

  async function save(service) {
    await saveService(service)
    await refresh()
  }

  async function remove(service) {
    await deleteService(service)
    await refresh()
  }

  return (
    <ServiceContext.Provider value={{ ...catalogue, ready, error, refresh, save, remove }}>
      {children}
    </ServiceContext.Provider>
  )
}

export const useServices = () => useContext(ServiceContext)
