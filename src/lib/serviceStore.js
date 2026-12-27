import { previewStore } from './previewStore.js'
import { buildCatalogue, isBuiltIn, ServiceError, validateService } from './services.js'

const changes = previewStore('services')
export const listChanges = changes.list
export const subscribeToServices = changes.subscribe

// Validate against the latest data inside the write transaction, including other tabs' edits.
function update(item, remove) {
  return changes.write((store, abort) => {
    const read = store.getAll()
    read.onsuccess = () => {
      try {
        const catalogue = buildCatalogue(read.result)
        const current = catalogue.editable.find(entry => entry.id === item.id)
        if (item.id && (!current || current.revision !== item.revision)) {
          throw new ServiceError('This service changed in another tab. Close this window and try again.')
        }
        if (remove) {
          // Only built-in services need a deletion marker to keep them hidden after a reload.
          if (isBuiltIn(item.id)) store.put({ id: item.id, deleted: true })
          else store.delete(item.id)
          return
        }
        validateService(item, catalogue)
        const service = current ? item : { ...item, id: 'custom-' + crypto.getRandomValues(new Uint32Array(3)).join('-'), created: Date.now() }
        store.put({ ...service, revision: (service.revision || 0) + 1 })
      } catch (error) {
        abort(error)
      }
    }
    return read
  })
}

export const saveService = item => update(item, false)
export const deleteService = item => update(item, true)
