import { useState } from 'react'
import { OfferDialog } from '../offers/OfferDialog'

export function DeleteConfirmation({ kind, item, onClose, onDelete, children }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function confirm() {
    setBusy(true)
    try {
      await onDelete(item)
    } catch (err) {
      setError(err instanceof DOMException
        ? 'Could not delete this ' + kind + '. Check your browser storage and try again.'
        : err.message)
      setBusy(false)
    }
  }

  return (
    <OfferDialog title={'Delete ' + kind + '?'} onClose={onClose} busy={busy}>
      <p className="delete-note">
        <strong>{item.title}</strong> {children} This cannot be undone.
      </p>
      {error && <p role="alert">{error}</p>}
      <div className="editor-actions">
        <button type="button" className="text-action" onClick={onClose} disabled={busy}>Cancel</button>
        <button type="button" className="btn delete-confirm" onClick={confirm} disabled={busy}>Delete {kind}</button>
      </div>
    </OfferDialog>
  )
}
