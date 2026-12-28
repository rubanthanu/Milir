import test from 'node:test'
import assert from 'node:assert/strict'
import { international } from '../src/data/contact.js'
import {
  addDays, liveOffers, newOffer, offerCode, offerLink, offerMessage,
  offerState, offerWhatsApp, todayInJaffna,
} from '../src/lib/offers.js'

const day = '2027-01-01'
const offer = {
  ...newOffer(day), id: 14, title: 'Photo & frame · மிளிர்', description: 'Full colour',
  price_lkr: 1500, status: 'published',
}

test('offers use Sri Lanka calendar days, including the entire final day', () => {
  assert.equal(todayInJaffna(new Date('2026-12-31T18:29:59Z')), '2026-12-31')
  assert.equal(todayInJaffna(new Date('2026-12-31T18:30:00Z')), day)
  assert.equal(offerState(offer, addDays(day, -1)), 'scheduled')
  assert.equal(offerState(offer, day), 'live')
  assert.equal(offerState(offer, offer.ends_on), 'live')
  assert.equal(offerState(offer, addDays(offer.ends_on, 1)), 'expired')
})

test('only live offers appear, ordered by feature and recency', () => {
  const featured = { ...offer, featured_at: '2027-01-02T12:00:00Z' }
  const newer = { ...offer, id: 15, starts_on: '2027-01-02' }
  const queued = { ...offer, id: 16, starts_on: '2027-01-05' }
  const hidden = ['draft', 'paused', 'archived'].map(status => ({ ...featured, status }))
  const rows = [newer, ...hidden, queued, featured]
  assert.deepEqual(liveOffers(rows, '2027-01-03'), [featured, newer])
  assert.deepEqual(liveOffers(rows.slice(0, -1), '2027-01-06'), [queued, newer])
  assert.deepEqual(liveOffers(rows, '2027-01-09'), [])
})

test('offer links and WhatsApp drafts preserve the code, optional price and Tamil text', () => {
  const url = new URL(offerWhatsApp(offer))
  assert.equal(offerCode(14), 'MD-014')
  assert.equal(offerLink(1456), '/?offer=MD-1456#offers')
  assert.equal(url.pathname, '/' + international)
  assert.equal(url.searchParams.get('text'), offerMessage(offer))
  assert.match(offerMessage(offer), /Photo & frame · மிளிர்.*MD-014.*1,500/)
  assert.doesNotMatch(offerMessage({ ...offer, price_lkr: null }), /Rs\./)
})

test('duplicating a campaign starts a separate draft with fresh dates', () => {
  const copy = newOffer('2027-02-27', { ...offer, featured_at: '2027-01-01', artwork: 'poster.webp' })
  assert.equal(copy.id, undefined)
  assert.equal(copy.status, 'draft')
  assert.equal(copy.featured_at, null)
  assert.equal(copy.starts_on, '2027-02-27')
  assert.equal(copy.ends_on, '2027-03-06')
  assert.equal(copy.artwork, 'poster.webp')
  assert.match(offerMessage(copy), /மிளிர்.*1,500/)
  assert.doesNotMatch(offerMessage(copy), /MD-|undefined/)
})
