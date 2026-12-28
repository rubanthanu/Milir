import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Mail, Phone, X } from 'lucide-react'
import { useServices } from '../services/ServiceProvider'
import { PreviewImage } from './PreviewImage'
import { international, phone } from '../../data/contact'
import { quoteLinks } from '../../lib/quoteLinks'
import { WhatsApp } from './WhatsApp'

export function QuoteDialog({ request, onClose }) {
  const { allServices } = useServices()
  const dialog = useRef(null)
  const [id, setId] = useState(request.id)
  const [notes, setNotes] = useState(request.details)
  const [quantity, setQuantity] = useState('1')
  const item = allServices.find(entry => entry.id === id)

  useEffect(() => {
    const el = dialog.current
    el.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
      el.close()
    }
  }, [])

  function submit(e) {
    e.preventDefault()
    if (!item) return
    const links = quoteLinks(item.title, quantity, notes)

    if (e.nativeEvent.submitter?.value === 'email') {
      window.location.href = links.email
    } else {
      window.open(links.whatsapp, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <dialog ref={dialog} className="quote-dialog" aria-labelledby="quote-title"
      onClose={event => {
        // Strict Mode can reopen the dialog before the previous close event arrives.
        if (!event.currentTarget.open) onClose()
      }} onClick={event => {
        if (event.target === dialog.current) dialog.current.close()
      }}>
      <div className="dialog-content">
        <div className="flex items-center justify-between gap-3">
          <h2 id="quote-title">Get a quote</h2>
          <button className="circle-btn" aria-label="Close quote form" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <form onSubmit={submit}>
          <div className="quote-inputs">
            <label>Service
              <span className="relative block">
                <select value={item?.id || ''} required onChange={e => setId(e.target.value)}>
                  <option value="" disabled>Select a service</option>
                  {allServices.map(s => <option value={s.id} key={s.id}>{s.title}</option>)}
                </select>
                <ChevronDown size={17} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"/>
              </span>
            </label>
            <label>Quantity
              <input type="number" min="1" step="1" inputMode="numeric" required value={quantity} onChange={e => setQuantity(e.target.value)} />
            </label>
          </div>
          {id && !item && <p className="quote-note" role="alert">This service is no longer listed. Choose another service.</p>}
          {item && (item.description || item.id === 'frames') && (
            <div className="service-info" aria-live="polite">
              {item.image && <PreviewImage source={item.image} width="92" height="92" alt={item.alt || item.title}/>}
              <div>
                {item.description && <p>{item.description}</p>}
                {item.id === 'frames' &&
                  <a href="#preview" onClick={() => dialog.current.close()} className="inline-block mt-1.5 text-blue font-semibold underline underline-offset-3">
                    Try a frame preview
                  </a>}
              </div>
            </div>
          )}
          <label className="mt-5 block">Project details {id !== 'other' && <span className="font-normal text-muted">(optional)</span>}
            <textarea rows="3" maxLength={700} value={notes} required={id === 'other'} onChange={e => setNotes(e.target.value)}
              placeholder={item?.hint || 'Size, design ideas and when you need it'}/>
          </label>
          <p className="quote-note">Review your request and attach any files in WhatsApp or your email app before sending.</p>
          <div className="quote-actions flex gap-2.5">
            <button className="btn btn-blue grow" type="submit" value="whatsapp"><WhatsApp size={20}/> Continue to WhatsApp</button>
            <button className="btn btn-outline" type="submit" value="email"><Mail size={19}/> Email</button>
          </div>
        </form>
        <a className="dialog-tel" href={'tel:+' + international}><Phone size={16}/> Call {phone}</a>
      </div>
    </dialog>
  )
}
