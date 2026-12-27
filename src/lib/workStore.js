import { previewStore } from './previewStore.js'
import { workChange } from './work.js'

const changes = previewStore('work')
export const listWorkChanges = changes.list
export const subscribeToWork = changes.subscribe

function update(item, remove) {
  return changes.write((store, abort) => {
    if (!item.id) return store.add(workChange(item, undefined, remove))

    // Check the revision and write within one transaction, reading only this project's photo.
    const read = store.get(item.id)
    read.onsuccess = () => {
      try {
        const change = workChange(item, read.result, remove)
        if (change) store.put(change)
        else store.delete(item.id)
      } catch (error) {
        abort(error)
      }
    }
    return read
  })
}

export const saveWork = item => update(item, false)
export const deleteWork = item => update(item, true)
