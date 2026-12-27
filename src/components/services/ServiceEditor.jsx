import { useRef, useState } from 'react'
import { ArrowUpRight, ImagePlus } from 'lucide-react'
import { checkFile } from '../../lib/checkFile'
import { ServiceError, studioImage } from '../../lib/services'
import { services } from '../../data/catalog'
import { OfferDialog } from '../offers/OfferDialog'
import { ServiceCard } from './ServiceCard'

export function ServiceEditor({ initial, onSave, onClose }) {
  const original = services.find(item => item.id === initial.id)
  const defaultPhoto = original ? '/images/' + original.id + '.webp' : studioImage
  const [card, setCard] = useState(!initial.id || Boolean(initial.image))
  const [item, setItem] = useState({
    title: '', description: '', hint: '', ...initial,
    image: initial.image || initial.savedPhoto || defaultPhoto, alt: initial.alt || '',
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const picker = useRef(null)

  function change(values) {
    setItem(current => ({ ...current, ...values }))
    setError('')
  }

  async function upload(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    try {
      await checkFile(file)
      change({ image: file, alt: '' })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      await onSave({
        ...item, title: item.title.trim(), description: item.description.trim(), hint: item.hint.trim(),
        image: card ? item.image : null, alt: item.alt.trim(),
        savedPhoto: !card && item.image !== defaultPhoto ? item.image : null,
      })
    } catch (err) {
      setError(err instanceof ServiceError ? err.message : 'Could not save this service. Check your browser storage and try again.')
      setBusy(false)
    }
  }

  const title = item.title.trim() || 'Service name'
  return (
    <OfferDialog title={initial.id ? 'Edit service' : 'New service'} onClose={onClose} busy={busy} wide>
      <form className="offer-form" onSubmit={submit}>
        <fieldset disabled={busy}>
          <label>Service name
            <input required maxLength={60} placeholder="e.g. Sticker printing" value={item.title}
              onChange={event => change({ title: event.target.value })}/>
          </label>
          <label>Show on the website as
            <select value={card ? 'card' : 'link'} onChange={event => setCard(event.target.value === 'card')}>
              <option value="card">Photo card</option>
              <option value="link">Text link under “View all”</option>
            </select>
          </label>
          {card && <>
            <div className="service-upload">
              <input type="file" ref={picker} hidden accept="image/jpeg,image/png,image/webp"
                aria-label="Choose a service photo" onChange={upload}/>
              <button type="button" className="text-action" onClick={() => picker.current.click()}>
                <ImagePlus size={18}/>{item.image === studioImage ? 'Upload photo' : 'Change photo'}
              </button>
              {item.image !== defaultPhoto && <button type="button" className="text-action"
                onClick={() => change({ image: defaultPhoto, alt: original?.alt || '' })}>Use default photo</button>}
              <small>JPG, PNG or WebP up to 5 MB. Photos are cropped from the centre.</small>
            </div>
            <label>Photo description <small>(optional)</small>
              <input maxLength={180} value={item.alt} placeholder="Describe the photo for screen readers"
                onChange={event => change({ alt: event.target.value })}/>
            </label>
          </>}
          <label>Quote form description <small>(optional)</small>
            <textarea rows={3} maxLength={500} placeholder="Describe what customers can order" value={item.description}
              onChange={event => change({ description: event.target.value })}/>
          </label>
          <label>Project details hint <small>(optional)</small>
            <input maxLength={140} placeholder="e.g. Size, finish and artwork" value={item.hint}
              onChange={event => change({ hint: event.target.value })}/>
          </label>
        </fieldset>
        <div className="offer-proof service-proof">
          <h3 className="proof-label">Website preview</h3>
          {card ? <ServiceCard item={{ ...item, title }} eager/> : (
            <div className="service-preview-link">{title}<ArrowUpRight size={22}/></div>
          )}
          {item.description.trim() && <>
            <h3 className="proof-label">Quote form</h3>
            <p>{item.description}</p>
          </>}
        </div>
        <div className="editor-bottom">
          {error && <p role="alert">{error}</p>}
          <div className="editor-actions">
            <button className="text-action" type="button" disabled={busy} onClick={onClose}>Cancel</button>
            <button className="btn btn-blue" type="submit" disabled={busy}>{initial.id ? 'Save changes' : 'Add service'}</button>
          </div>
        </div>
      </form>
    </OfferDialog>
  )
}
