import test from 'node:test'
import assert from 'node:assert/strict'
import { allServices, services } from '../src/data/catalog.js'
import { buildCatalogue, isBuiltIn, ServiceError, studioImage, validateService } from '../src/lib/services.js'

const ids = items => items.map(item => item.id)
const stickers = { id: 'custom-1', title: 'Stickers', image: studioImage, created: 1 }

test('a fresh catalogue preserves the original card, link and quote order', () => {
  const catalogue = buildCatalogue()
  assert.deepEqual(ids(catalogue.allServices), ids(allServices))
  assert.deepEqual(ids(catalogue.services), ids(services))
  assert.equal(catalogue.services[0].image, '/images/cards.webp')
  assert.ok(catalogue.editable.every(item => isBuiltIn(item.id)))
  assert.ok(!isBuiltIn(stickers.id))
  assert.ok(!isBuiltIn('other'))
})

test('new cards appear first and edits preserve references and placement', () => {
  const newest = { ...stickers, id: 'custom-2', title: 'Stamps', created: 2 }
  const initial = buildCatalogue([stickers, newest])
  const cards = initial.services.find(item => item.id === 'cards')
  const updated = { ...cards, title: 'Visiting cards', image: new Blob(['photo']) }
  const revised = buildCatalogue([newest, stickers, updated])
  assert.deepEqual(ids(revised.services), ['custom-2', 'custom-1', ...ids(services)])
  assert.equal(revised.allServices.find(s => s.id === 'cards'), updated)
  assert.equal(buildCatalogue().services[0].title, 'Business cards')
})

test('switching display type moves the service without duplicating its quote option', () => {
  const link = { ...stickers, image: null }
  const calendar = { id: 'calendars', title: 'Calendars', image: studioImage }
  const catalogue = buildCatalogue([link, calendar])
  assert.ok(!catalogue.services.includes(link))
  assert.equal(catalogue.otherServices[0], link)
  assert.ok(catalogue.services.includes(calendar))
  assert.equal(new Set(ids(catalogue.allServices)).size, allServices.length + 1)
})

test('deletions survive reloads and custom requests remain possible with an empty catalogue', () => {
  const changes = allServices.map(({ id }) => ({ id, deleted: true }))
  const empty = buildCatalogue(changes)
  assert.deepEqual(empty.editable, [])
  assert.deepEqual(empty.services, [])
  assert.deepEqual(ids(empty.allServices), ['other'])
  assert.deepEqual(ids(empty.otherServices), ['other'])
  assert.deepEqual(ids(buildCatalogue([...changes, stickers]).allServices), ['custom-1', 'other'])
})

test('service names cannot be blank, duplicate the fallback or collide with another service', () => {
  const catalogue = buildCatalogue([stickers])
  for (const title of ['  ', ' stICKers ', 'CUSTOM MUGS', 'Calendars', 'Other project']) {
    assert.throws(() => validateService({ title }, catalogue), ServiceError)
  }
  assert.doesNotThrow(() => validateService(stickers, catalogue))
  assert.doesNotThrow(() => validateService({ title: 'மிளிர்' }, catalogue))
})
