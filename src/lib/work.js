import { samples } from '../data/catalog.js'

const originals = new Map(samples.map(sample => [
  sample.id, { ...sample, image: '/images/' + sample.id + '.webp' },
]))

export function buildWorks(changes = []) {
  const entries = new Map(originals)
  for (const item of changes) {
    if (item.deleted) entries.delete(item.id)
    else entries.set(item.id, item)
  }
  return [...entries.values()].sort((a, b) => (b.created || 0) - (a.created || 0))
}

export class WorkError extends Error {}

// A missing stored record can be an untouched sample or a project deleted in another tab.
export function workChange(item, stored, remove = false) {
  const original = originals.get(item.id)
  const current = stored || original
  if ((item.id || remove) && (!current || current.deleted || current.revision !== item.revision)) {
    throw new WorkError('This project changed in another tab. Close this window and try again.')
  }
  if (remove) return original ? { id: item.id, deleted: true } : null

  const title = item.title?.trim()
  const product = item.product?.trim()
  if (!title) throw new WorkError('Enter a project name.')
  if (!product) throw new WorkError('Choose a category.')
  if (!item.image || (typeof item.image === 'string' ? !item.image.trim() : !item.image.size)) {
    throw new WorkError('Choose a photo of this project.')
  }

  const identity = current || {
    id: 'work-' + crypto.getRandomValues(new Uint32Array(3)).join('-'),
    created: Date.now(),
  }
  return {
    ...identity, title, product, image: item.image,
    caption: item.caption?.trim() || '', alt: item.alt?.trim() || '',
    revision: (identity.revision || 0) + 1,
  }
}
