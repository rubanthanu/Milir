// Each preview keeps its own database so existing offers and uploaded files stay intact.
export function previewStore(table, initialise) {
  const name = 'milir-' + table + '-preview'

  function open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(name, 1)
      request.onupgradeneeded = () => {
        const store = request.result.createObjectStore(table, { keyPath: 'id', autoIncrement: true })
        initialise?.(store)
      }
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  async function transact(mode, operation) {
    const db = await open()
    try {
      const result = await new Promise((resolve, reject) => {
        const transaction = db.transaction(table, mode)
        transaction.onabort = () => reject(transaction.error || new Error('Changes were cancelled.'))
        const request = operation(transaction.objectStore(table), error => {
          reject(error)
          transaction.abort()
        })
        transaction.oncomplete = () => resolve(request.result)
      })
      if (mode === 'readwrite' && 'BroadcastChannel' in window) {
        const channel = new BroadcastChannel(name)
        channel.postMessage('refresh')
        channel.close()
      }
      return result
    } finally {
      db.close()
    }
  }

  function subscribe(refresh) {
    const channel = 'BroadcastChannel' in window ? new BroadcastChannel(name) : null
    if (channel) channel.onmessage = refresh
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      channel?.close()
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }

  return {
    list: () => transact('readonly', store => store.getAll()),
    write: operation => transact('readwrite', operation),
    subscribe,
  }
}
