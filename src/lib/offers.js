import { services } from '../data/catalog.js'
import { whatsapp } from './quoteLinks.js'

const localDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Colombo' })
const displayDay = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})
const rupees = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 0 })

export const todayInJaffna = (now = new Date()) => localDay.format(now)
export const addDays = (day, count) => new Date(Date.parse(day) + count * 86400000).toISOString().slice(0, 10)
export const formatDay = day => day ? displayDay.format(new Date(day)) : 'Choose a date'
export const priceLabel = price => price ? 'Rs. ' + rupees.format(price) : 'Ask for price'
export const offerCode = id => 'MD-' + String(id).padStart(3, '0')
export const offerLink = id => '/?offer=' + offerCode(id) + '#offers'

export function offerState(offer, today) {
  if (offer.status !== 'published') return offer.status
  if (offer.starts_on > today) return 'scheduled'
  if (offer.ends_on < today) return 'expired'
  return 'live'
}

export function liveOffers(offers, today) {
  return offers.filter(offer => offerState(offer, today) === 'live')
    .sort((a, b) => (b.featured_at || '').localeCompare(a.featured_at || '') ||
      b.starts_on.localeCompare(a.starts_on) || b.id - a.id)
}

export function offerMessage(offer) {
  const amount = offer.price_lkr ? ' for ' + priceLabel(offer.price_lkr) : ''
  const reference = offer.id ? ' (' + offerCode(offer.id) + ')' : ''
  return 'Hi Milir Design! I’m interested in “' + (offer.title.trim() || 'Offer title') + '”' +
    reference + amount + '. Is it still available? How can I order?'
}

export const offerWhatsApp = offer => whatsapp(offerMessage(offer))

export function serviceImage(serviceId) {
  const product = services.find(service => service.id === serviceId)
  return '/images/' + (product?.id || 'milir-prints-small') + '.webp'
}

export function newOffer(today, copy) {
  return {
    title: copy?.title || '', description: copy?.description || '',
    price_lkr: copy?.price_lkr ?? null, service_id: copy?.service_id || '',
    artwork: copy?.artwork ?? null, sample: false,
    starts_on: today, ends_on: addDays(today, 7), status: 'draft', featured_at: null,
  }
}
