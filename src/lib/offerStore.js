import { sampleOffers } from '../data/sampleOffers.js'
import { previewStore } from './previewStore.js'

const offers = previewStore('offers', store => {
  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    for (const offer of sampleOffers()) store.add(offer)
  }
})

export const listOffers = offers.list
export const subscribeToOffers = offers.subscribe

export function saveOffer(offer) {
  // Change the featured selection and save its replacement in one transaction.
  return offers.write(store => {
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
}
