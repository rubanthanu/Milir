import { services, otherServices } from '../data/catalog.js'

export const studioImage = '/images/milir-prints-small.webp'
const defaults = [
  ...services.map(item => ({ ...item, image: '/images/' + item.id + '.webp' })),
  ...otherServices.filter(item => item.id !== 'other'),
]
const customEnquiry = otherServices.find(item => item.id === 'other')

export function buildCatalogue(changes = []) {
  const entries = new Map(defaults.map(item => [item.id, item]))
  for (const item of changes) {
    if (item.id === 'other') continue
    if (item.deleted) entries.delete(item.id)
    else entries.set(item.id, item)
  }
  // Preserve the studio's original order and put newly added services first.
  const sorted = [...entries.values()].sort((a, b) => (b.created || 0) - (a.created || 0))
  const cards = sorted.filter(item => item.image)
  const links = sorted.filter(item => !item.image)
  const editable = [...cards, ...links]
  return {
    services: cards,
    otherServices: [...links, customEnquiry],
    editable,
    allServices: [...editable, customEnquiry],
  }
}

export class ServiceError extends Error {}

export function validateService(item, catalogue) {
  if (!item.title.trim()) throw new ServiceError('Enter a service name.')
  const name = item.title.trim().toLowerCase()
  if (catalogue.allServices.some(entry => entry.id !== item.id && entry.title.toLowerCase() === name)) {
    throw new ServiceError('There’s already a service with this name. Choose another name.')
  }
}

export function isBuiltIn(id) {
  return defaults.some(item => item.id === id)
}
