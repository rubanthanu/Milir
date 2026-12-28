'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { buildWorks } from '../../lib/work'
import { deleteWork, listWorkChanges, saveWork, subscribeToWork } from '../../lib/workStore'

const WorkContext = createContext(null)

export function WorkProvider({ children }) {
  const [works, setWorks] = useState(buildWorks)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const version = useRef(0)

  const refresh = useCallback(async () => {
    const request = ++version.current
    try {
      const changes = await listWorkChanges()
      if (request !== version.current) return
      setWorks(buildWorks(changes))
      setError('')
      setReady(true)
    } catch {
      if (request !== version.current) return
      setError('Could not load saved projects. Allow site storage in this browser and try again.')
    }
  }, [])

  useEffect(() => {
    refresh()
    const unsubscribe = subscribeToWork(refresh)
    return () => {
      version.current++
      unsubscribe()
    }
  }, [refresh])

  async function save(item) {
    await saveWork(item)
    await refresh()
  }

  async function remove(item) {
    await deleteWork(item)
    await refresh()
  }

  return (
    <WorkContext.Provider value={{ works, ready, error, refresh, save, remove }}>
      {children}
    </WorkContext.Provider>
  )
}

export const useWork = () => useContext(WorkContext)
