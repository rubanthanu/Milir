'use client'

import { useState } from 'react'
import { Archive, ArrowUpRight, Copy, Link2, Monitor, Plus, Star } from 'lucide-react'
import { formatDay, newOffer, offerCode, offerLink, offerState, priceLabel, todayInJaffna } from '../../lib/offers'
import { OfferDialog } from './OfferDialog'
import { OfferEditor } from './OfferEditor'
import { OfferImage } from './OfferTicket'
import { OfferProof } from './OfferProof'
import { useOffers } from './OfferProvider'

const filters = ['all', 'live', 'scheduled', 'draft', 'paused', 'expired', 'archived']

function OfferDetails({ offer, onClose, onDuplicate, onArchive }) {
  const [copy, setCopy] = useState('')
  const live = offerState(offer, todayInJaffna()) === 'live'
  const url = new URL(offerLink(offer.id), window.location.origin).href

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopy('Copied. This link works in this browser only.')
    } catch {
      setCopy(url)
    }
  }

  return (
    <OfferDialog title={'Offer ' + offerCode(offer.id)} onClose={onClose}>
      <OfferProof offer={offer} />
      <div className="detail-actions">
        {live && <>
          <a className="text-action" href={offerLink(offer.id)}>View on website <ArrowUpRight size={17}/></a>
          <button className="text-action" onClick={copyLink}><Link2 size={16}/> Copy preview link</button>
        </>}
        <button className="text-action" onClick={onDuplicate}><Copy size={16}/> Duplicate</button>
        {offer.status !== 'archived' &&
          <button className="text-action" onClick={onArchive}><Archive size={16}/> Archive</button>}
      </div>
      {copy && <p className="copy-feedback" role="status">{copy}</p>}
    </OfferDialog>
  )
}

function OfferRow({ offer, today, onEdit, onView, onChange }) {
  const state = offerState(offer, today)
  const live = state === 'live'
  const featured = Boolean(offer.featured_at)
  const archived = state === 'archived'
  const toggle = state === 'paused' ? 'published' : 'paused'
  return (
    <li className="admin-row">
      <button className="offer-summary" onClick={onView} aria-label={'Preview ' + offer.title}>
        <OfferImage offer={offer} />
        <span>
          <strong>{offer.title}</strong>
          <small>{offerCode(offer.id)} · {priceLabel(offer.price_lkr)}{offer.sample && ' · Sample'}</small>
          <small>{formatDay(offer.starts_on)} – {formatDay(offer.ends_on)}</small>
        </span>
      </button>
      <span className={'offer-state ' + state}>{state}</span>
      <div className="row-actions">
        {live && <button className="pin" aria-pressed={featured}
          aria-label={(featured ? 'Unfeature ' : 'Feature ') + offer.title}
          onClick={() => onChange({ featured_at: featured ? null : new Date().toISOString() })}>
          <Star size={16} fill={featured ? 'currentColor' : 'none'}/>{featured ? 'Featured' : 'Feature'}
        </button>}
        <button onClick={onView}>Details</button>
        {!archived && <button onClick={onEdit}>Edit</button>}
        {archived && <button onClick={() => onChange({ status: 'draft' })}>Restore draft</button>}
        {['live', 'scheduled', 'paused'].includes(state) &&
          <button onClick={() => onChange({ status: toggle, featured_at: null })}>
            {state === 'paused' ? 'Resume' : 'Pause'}
          </button>}
      </div>
    </li>
  )
}

export function OfferAdmin() {
  const { offers, active, today, error, refresh, save } = useOffers()
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [viewId, setViewId] = useState(null)
  const [notice, setNotice] = useState('')
  const [failed, setFailed] = useState(false)
  const viewed = offers.find(o => o.id === viewId)
  const count = status => offers.filter(item => offerState(item, today) === status).length
  const rows = offers.filter(o => filter === 'all' ? o.status !== 'archived' : offerState(o, today) === filter)
  rows.sort((a, b) => filters.indexOf(offerState(a, today)) - filters.indexOf(offerState(b, today)) ||
    Number(Boolean(b.featured_at)) - Number(Boolean(a.featured_at)) || b.id - a.id)

  async function saveEditor(offer) {
    await save(offer)
    setEditing(null)
    setFilter('all')
    setFailed(false)
    setNotice(offer.status === 'draft' ? 'Draft saved.' : offer.starts_on > today ?
      'Scheduled for ' + formatDay(offer.starts_on) + '.' : 'Offer saved. View it on the website in this browser.')
  }

  async function change(offer, fields) {
    try {
      await save({ ...offer, ...fields })
      setFailed(false)
      setViewId(null)
      setNotice(fields.status === 'archived' ? 'Offer archived. You can restore it from Archived.' : 'Changes saved.')
    } catch {
      setFailed(true)
      setViewId(null)
      setNotice('Could not save your changes. Check browser storage and try again.')
    }
  }

  return (
    <main className="admin-wrap">
      <div className="admin-title">
        <h1>Offers</h1>
        <button className="btn btn-blue" onClick={() => setEditing(newOffer(today))} disabled={!today || Boolean(error)}>
          <Plus size={19}/> New offer
        </button>
      </div>
      <p className="local-notice"><Monitor size={18}/>
        Local preview. Offers and uploads stay in this browser. Changes won’t reach other devices.
      </p>
      {error ? (
        <p role="alert">{error} <button className="text-action" onClick={refresh}>Try again</button></p>
      ) : !today ? <p role="status">Loading offers…</p> : <>
        <div className="offer-toolbar">
          <p>{active.length} live · {count('scheduled')} scheduled <span>· {formatDay(today)} in Jaffna</span></p>
          <select value={filter} onChange={event => { setFilter(event.target.value); setNotice('') }}
            aria-label="Filter offers">
            {filters.map(value => <option key={value} value={value}>
              {value === 'all' ? 'All offers' : value[0].toUpperCase() + value.slice(1) + ' (' + count(value) + ')'}
            </option>)}
          </select>
        </div>
        {rows.length ? (
          <ul aria-label="Offers">
            {rows.map(offer => <OfferRow key={offer.id} offer={offer} today={today}
              onChange={fields => change(offer, fields)} onEdit={() => setEditing(offer)}
              onView={() => setViewId(offer.id)} />)}
          </ul>
        ) : <p className="empty-state">{filter === 'all'
          ? 'Add a new offer to preview it on the homepage.' : 'No offers match this filter.'}</p>}
        <p role={failed ? 'alert' : 'status'} className="offer-feedback">{notice}</p>
      </>}
      {editing && <OfferEditor initial={editing} onSave={saveEditor} onClose={() => setEditing(null)}/>}
      {viewed && <OfferDetails offer={viewed} onClose={() => setViewId(null)}
        onDuplicate={() => { setEditing(newOffer(today, viewed)); setViewId(null) }}
        onArchive={() => change(viewed, { status: 'archived', featured_at: null })} />}
    </main>
  )
}
