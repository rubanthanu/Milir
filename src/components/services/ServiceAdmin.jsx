'use client'

import { useState } from 'react'
import { Monitor, Pencil, Plus, Text, Trash2 } from 'lucide-react'
import { ServiceError } from '../../lib/services'
import { OfferDialog } from '../offers/OfferDialog'
import { PreviewImage } from '../ui/PreviewImage'
import { ServiceEditor } from './ServiceEditor'
import { useServices } from './ServiceProvider'

function DeleteService({ service, onClose, onDelete }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function confirm() {
    setBusy(true)
    try {
      await onDelete(service)
    } catch (err) {
      setError(err instanceof ServiceError ? err.message : 'Could not delete this service. Check your browser storage and try again.')
      setBusy(false)
    }
  }

  return (
    <OfferDialog title="Delete service?" onClose={onClose} busy={busy}>
      <p className="delete-note">
        <strong>{service.title}</strong> will be removed from the website and quote form in this browser.
        Existing offers will stay, but any that use this service’s photo will show the studio image instead.
        This cannot be undone.
      </p>
      {error && <p role="alert">{error}</p>}
      <div className="editor-actions">
        <button type="button" className="text-action" onClick={onClose} disabled={busy}>Cancel</button>
        <button type="button" className="btn delete-confirm" onClick={confirm} disabled={busy}>Delete service</button>
      </div>
    </OfferDialog>
  )
}

export function ServiceAdmin() {
  const { services, editable, ready, error, refresh, save, remove } = useServices()
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [notice, setNotice] = useState('')
  const [filter, setFilter] = useState('all')
  const rows = editable.filter(item => filter === 'all' || (filter === 'cards' ? item.image : !item.image))

  async function saveEditor(item) {
    await save(item)
    setEditing(null)
    setFilter('all')
    setNotice(item.title + (item.id ? ' updated.' : ' added.'))
  }

  async function deleteItem(item) {
    await remove(item)
    setDeleting(null)
    setNotice(item.title + ' deleted.')
  }

  return (
    <main className="admin-wrap service-admin">
      <div className="admin-title">
        <h1>Services</h1>
        <button className="btn btn-blue" disabled={!ready || Boolean(error)} onClick={() => setEditing({})}>
          <Plus size={19}/> New service
        </button>
      </div>
      <p className="local-notice"><Monitor size={18}/>
        Local preview. Services and photos stay in this browser. Changes won’t reach other devices.
      </p>
      {error ? (
        <p role="alert">{error} <button className="text-action" onClick={refresh}>Try again</button></p>
      ) : !ready ? <p role="status">Loading services…</p> : <>
        <div className="offer-toolbar">
          <p>{services.length} photo cards · {editable.length - services.length} text links</p>
          <select aria-label="Filter services" value={filter}
            onChange={event => { setFilter(event.target.value); setNotice('') }}>
            <option value="all">All services</option>
            <option value="cards">Photo cards</option>
            <option value="links">Text links</option>
          </select>
        </div>
        <p role="status" className="offer-feedback">{notice}</p>
        {rows.length ? (
          <ul aria-label="Services">
            {rows.map(item => (
              <li key={item.id} className="admin-row">
                <button className="offer-summary" onClick={() => setEditing(item)} aria-label={'Open ' + item.title}>
                  {item.image ? <PreviewImage source={item.image}/> : <span className="link-icon"><Text size={24}/></span>}
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.image ? 'Photo card' : 'Text link'}</small>
                  </span>
                </button>
                <div className="row-actions">
                  <button onClick={() => setEditing(item)} aria-label={'Edit ' + item.title}><Pencil size={15}/> Edit</button>
                  <button className="delete-action" onClick={() => setDeleting(item)} aria-label={'Delete ' + item.title}>
                    <Trash2 size={16}/> Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="empty-state">{editable.length ? 'No services match this filter.' : 'Add a service to get started.'}</p>}
        <p className="offer-feedback">“Other project” stays available for custom quote requests.</p>
      </>}
      {editing && <ServiceEditor initial={editing} onSave={saveEditor} onClose={() => setEditing(null)}/>}
      {deleting && <DeleteService service={deleting} onDelete={deleteItem} onClose={() => setDeleting(null)}/>}
    </main>
  )
}
