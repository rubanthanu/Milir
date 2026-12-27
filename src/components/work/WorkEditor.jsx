import { useRef, useState } from 'react'
import { ImagePlus } from 'lucide-react'
import { checkFile } from '../../lib/checkFile'
import { WorkError } from '../../lib/work'
import { OfferDialog } from '../offers/OfferDialog'
import { useServices } from '../services/ServiceProvider'
import { PreviewImage } from '../ui/PreviewImage'

export function WorkEditor({ initial, onSave, onClose }) {
  const { allServices } = useServices()
  const [item, setItem] = useState({ title: '', caption: '', image: null, alt: '', ...initial })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const picker = useRef(null)
  const missing = item.product && !allServices.some(service => service.id === item.product)
  const category = missing ? 'other' : item.product
  const name = item.title.trim() || 'Project name'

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
      await onSave({ ...item, product: category, title: item.title.trim() })
    } catch (err) {
      setError(err instanceof WorkError ? err.message : 'Could not save this project. Check your browser storage and try again.')
      setBusy(false)
    }
  }

  return (
    <OfferDialog title={initial.id ? 'Edit project' : 'New project'} onClose={onClose} busy={busy} wide>
      <form className="offer-form" onSubmit={submit}>
        <fieldset disabled={busy}>
          <label>Project name
            <input required maxLength={80} placeholder="e.g. Island Club" value={item.title}
              onChange={event => change({ title: event.target.value })}/>
          </label>
          <label>Category
            <select required value={category} onChange={event => change({ product: event.target.value })}>
              <option value="" disabled>Choose a service</option>
              {allServices.map(service => (
                <option key={service.id} value={service.id}>{service.id === 'other' ? 'Other projects' : service.title}</option>
              ))}
            </select>
          </label>
          <small>{missing ? 'The original service was removed. Choose a new category or keep Other projects.'
            : 'Categories come from Services. Add a separate project for each design.'}</small>
          <div className="photo-upload">
            <input type="file" ref={picker} hidden accept="image/jpeg,image/png,image/webp"
              aria-label="Choose a project photo" onChange={upload}/>
            <button type="button" className="text-action" onClick={() => picker.current.click()}>
              <ImagePlus size={18}/>{item.image ? 'Change photo' : 'Upload photo'}
            </button>
            <small>JPG, PNG or WebP up to 5 MB. Visitors can open the full photo.</small>
          </div>
          <label>Photo description <small>(optional)</small>
            <input maxLength={180} value={item.alt} placeholder="Describe the photo for screen readers"
              onChange={event => change({ alt: event.target.value })}/>
          </label>
          <label>Caption <small>(optional)</small>
            <textarea rows={3} maxLength={350} value={item.caption} placeholder="What did you make for this project?"
              onChange={event => change({ caption: event.target.value })}/>
          </label>
        </fieldset>
        <div className="offer-proof work-proof">
          <h3 className="proof-label">Website preview</h3>
          <figure>
            {item.image ? <PreviewImage source={item.image} alt={item.alt || name}/> :
              <button type="button" disabled={busy} onClick={() => picker.current.click()}>
                <ImagePlus size={28}/> Choose a project photo
              </button>}
            <figcaption>{item.caption.trim() || name}</figcaption>
          </figure>
        </div>
        <div className="editor-bottom">
          {error && <p role="alert">{error}</p>}
          <div className="editor-actions">
            <button className="text-action" type="button" disabled={busy} onClick={onClose}>Cancel</button>
            <button className="btn btn-blue" type="submit" disabled={busy}>
              {initial.id ? 'Save changes' : 'Add project'}
            </button>
          </div>
        </div>
      </form>
    </OfferDialog>
  )
}
