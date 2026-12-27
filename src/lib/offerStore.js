import { sampleOffers } from '../data/sampleOffers.js'

// Local preview adapter. IndexedDB keeps uploaded files out of localStorage and the server.
const dbName = 'milir-offers-preview'
const table = 'offers'

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName, 1)
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore(table, { keyPath: 'id', autoIncrement: true })
      if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
        for (const offer of sampleOffers()) store.add(offer)
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function transact(mode, operation) {
  const db = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(table, mode)
      transaction.onabort = () => reject(transaction.error || new Error('Offer changes were cancelled.'))
      const result = operation(transaction.objectStore(table))
      transaction.oncomplete = () => resolve(result.result)
    })
  } finally {
    db.close()
  }
}

export const listOffers = () => transact('readonly', store => store.getAll())

export async function saveOffer(offer) {
  // Change the featured selection and save its replacement in one transaction.
  const id = await transact('readwrite', store => {
    const saved = store.put(offer)
    if (offer.featured_at) {
      const cursor = store.openCursor()
      cursor.onsuccess = () => {
        const entry = cursor.result
        if (!entry) return
        if (entry.key !== saved.result && entry.value.featured_at) {
          entry.update({ ...entry.value, featured_at: null })
        }
        entry.continue()
      }
    }
    return saved
  })
  if ('BroadcastChannel' in window) {
    const updates = new BroadcastChannel(dbName)
    updates.postMessage(id)
    updates.close()
  }
  return id
}

export function subscribeToOffers(refresh) {
  const updates = 'BroadcastChannel' in window ? new BroadcastChannel(dbName) : null
  if (updates) updates.onmessage = refresh
  window.addEventListener('focus', refresh)
  window.addEventListener('pageshow', refresh)
  return () => {
    updates?.close()
    window.removeEventListener('focus', refresh)
    window.removeEventListener('pageshow', refresh)
  }
}
