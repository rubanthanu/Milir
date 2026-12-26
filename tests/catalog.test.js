import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { allServices, samples, services } from '../src/data/catalog.js'

test('service IDs identify a single option in the quote form', () => {
  const ids = allServices.map(service => service.id)
  assert.ok(ids.every(Boolean))
  assert.equal(new Set(ids).size, ids.length)
})

test('each gallery sample links to a service on the site', () => {
  for (const sample of samples) {
    assert.ok(services.some(service => service.id === sample.product), sample.title)
  }
})

test('service and sample images have local files and text alternatives', () => {
  for (const item of [...services, ...samples]) {
    const image = new URL('../public/images/' + item.id + '.webp', import.meta.url)
    assert.ok(existsSync(image), item.title)
    assert.ok(item.alt.trim(), item.title)
  }
})
