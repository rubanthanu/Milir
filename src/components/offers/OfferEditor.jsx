import { useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { allServices } from '../../data/catalog'
import { todayInJaffna } from '../../lib/offers'
import { OfferDialog } from './OfferDialog'
import { OfferImage } from './OfferTicket'
import { OfferProof } from './OfferProof'

async function checkFile(file) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
    throw new Error('Choose a JPG, PNG or WebP file up to 5 MB.')
  }
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
  } catch {
    throw new Error('Could not open this image. Try a different photo.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function OfferEditor({ initial, onSave, onClose }) {
  const [offer, setOffer] = useState(initial)
  const [featured, setFeatured] = useState(Boolean(initial.featured_at))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const picker = useRef(null)
  const future = offer.starts_on > todayInJaffna()

  function change(fields) {
    setOffer(current => ({ ...current, ...fields }))
    setError('')
  }

  async function upload(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    try {
      await checkFile(file)
      change({ artwork: file })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function submit(event) {
    event.preventDefault()
    const draft = event.nativeEvent.submitter?.value === 'draft'
    if (busy) return
    if (!offer.title.trim() || !offer.description.trim()) {
      setError('Enter a name and a description for this offer.')
      return
    }
    if (!draft && offer.ends_on < todayInJaffna()) {
      setError('Choose today or a later end date before publishing.')
      return
    }
    setBusy(true)
    try {
      await onSave({
        ...offer, title: offer.title.trim(), description: offer.description.trim(),
        price_lkr: offer.price_lkr ? Number(offer.price_lkr) : null,
        status: draft ? 'draft' : 'published',
        featured_at: !draft && featured ? initial.featured_at || new Date().toISOString() : null,
      })
    } catch {
      setError('Could not save this offer. Check your browser storage and try a smaller poster.')
      setBusy(false)
    }
  }

  return (
    <OfferDialog title={initial.id ? 'Edit offer' : 'New offer'} onClose={onClose} busy={busy} wide>
      <form className="offer-form" onSubmit={submit} onKeyDown={event => {
        if (event.key === 'Enter' && event.target.tagName === 'INPUT' && !event.nativeEvent.isComposing) {
          event.preventDefault()
        }
      }}>
        <fieldset disabled={busy}>
          <label>Offer name
            <input required maxLength={100} placeholder="e.g. Two custom mugs" value={offer.title}
              onChange={e => change({ title: e.target.value })}/>
          </label>
          <label>What’s included and any conditions
            <textarea required maxLength={1000} rows={3} value={offer.description}
              onChange={e => change({ description: e.target.value })}/>
          </label>
          <div className="editor-pair">
            <label>Price in LKR <small>(optional)</small>
              <input type="number" inputMode="numeric" min="1" step="1" max="9999999" value={offer.price_lkr ?? ''}
                placeholder="Ask for price" onChange={e => change({ price_lkr: e.target.value })}/>
            </label>
            <label>Related service
              <select value={offer.service_id} onChange={e => change({ service_id: e.target.value })}>
                <option value="">General offer</option>
                {allServices.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
              </select>
            </label>
          </div>
          <div className="editor-upload">
            <OfferImage offer={offer}/>
            <div>
              <input type="file" ref={picker} hidden accept="image/jpeg,image/png,image/webp"
                aria-label="Choose a poster" onChange={upload}/>
              <button type="button" className="text-action" onClick={() => picker.current.click()}>
                <ImagePlus size={17}/>{offer.artwork ? 'Change poster' : 'Upload poster'}
              </button>
              <p>JPG, PNG or WebP up to 5 MB</p>
            </div>
            {offer.artwork && <button type="button" className="circle-btn" aria-label="Remove poster"
              onClick={() => change({ artwork: null })}><X/></button>}
          </div>
          <div className="editor-pair">
            <label>Starts
              <input type="date" value={offer.starts_on} required max="9999-12-31"
                onChange={e => change({ starts_on: e.target.value })}/>
            </label>
            <label>Last day
              <input type="date" value={offer.ends_on} min={offer.starts_on} max="9999-12-31" required
                onChange={e => change({ ends_on: e.target.value })}/>
            </label>
          </div>
          <small>Includes the full last day in Sri Lanka.</small>
          <label className="editor-feature">
            <input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)}/>
            Feature this offer on the homepage
          </label>
        </fieldset>
        <OfferProof offer={offer} />
        <div className="editor-bottom">
          {error && <p role="alert">{error}</p>}
          <div className="editor-actions">
            <button disabled={busy} className="text-action" value="draft" type="submit">
              {initial.status === 'published' ? 'Move to draft' : 'Save draft'}
            </button>
            <button disabled={busy} className="btn btn-blue" value="publish" type="submit">
              {future ? 'Schedule offer' : initial.status === 'published' ? 'Save changes' : 'Publish offer'}
            </button>
          </div>
        </div>
      </form>
    </OfferDialog>
  )
}
