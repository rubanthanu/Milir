import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export function OfferDialog({ title, children, onClose, busy = false, wide = false }) {
  const dialog = useRef(null)

  useEffect(() => {
    const el = dialog.current
    const overflow = document.body.style.overflow
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = overflow
    }
  }, [])

  return (
    <dialog ref={dialog} aria-label={title} className={'offer-dialog' + (wide ? ' wide' : '')}
      onCancel={event => {
        event.preventDefault()
        if (!busy) onClose()
      }}
      onClick={event => {
        if (event.target === dialog.current && !busy) onClose()
      }}>
      <div className="offer-dialog-body">
        <div className="offer-dialog-heading">
          <h2>{title}</h2>
          <button type="button" className="circle-btn" onClick={onClose} disabled={busy} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
