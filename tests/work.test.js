import test from 'node:test'
import assert from 'node:assert/strict'
import { samples } from '../src/data/catalog.js'
import { buildWorks, workChange, WorkError } from '../src/lib/work.js'

const draft = { title: '  மிளிர்  ', product: 'shirts', image: new Blob(['photo']) }

test('the original projects keep their text, order and local photos', () => {
  assert.deepEqual(buildWorks(), samples.map(item => ({ ...item, image: '/images/' + item.id + '.webp' })))
})

test('separate projects can share a category and title, with newest first', () => {
  const first = { ...workChange(draft), created: 1 }
  const next = { ...workChange(draft), created: 2 }
  const shirts = buildWorks([first, next]).filter(work => work.product === 'shirts')
  assert.notEqual(first.id, next.id)
  assert.deepEqual(shirts.map(work => work.id), [next.id, first.id, 'island'])
  assert.equal(first.title, 'மிளிர்')
  assert.equal(first.caption, '')
  assert.equal(first.alt, '')
  assert.equal(first.image, draft.image)
})

test('editing a project can change its category without changing identity or position', () => {
  const previous = workChange(draft)
  const updated = workChange({ ...previous, product: 'custom-2', caption: '  New print  ', created: 0 }, previous)
  assert.equal(updated.id, previous.id)
  assert.equal(updated.created, previous.created)
  assert.equal(updated.product, 'custom-2')
  assert.equal(updated.caption, 'New print')
  assert.equal(updated.revision, previous.revision + 1)
  const sample = buildWorks()[1]
  const revised = workChange({ ...sample, title: 'Custom stationery' })
  assert.equal(buildWorks([revised])[1].title, 'Custom stationery')
  assert.equal(buildWorks()[1].title, sample.title)
})

test('removing original projects hides them across reloads, removing uploads discards their records', () => {
  const uploaded = workChange(draft)
  assert.equal(workChange(uploaded, uploaded, true), null)
  const removals = buildWorks().map(work => workChange(work, undefined, true))
  assert.deepEqual(buildWorks(removals), [])
  assert.deepEqual(buildWorks([...removals, uploaded]), [uploaded])
})

test('another tab cannot overwrite changes or restore deleted projects by saving stale edits', () => {
  const original = buildWorks()[0]
  const changed = workChange({ ...original, title: 'Updated title' })
  const removed = workChange(changed, changed, true)
  assert.throws(() => workChange(original, changed), WorkError)
  assert.throws(() => workChange(original, changed, true), WorkError)
  assert.throws(() => workChange(original, removed), WorkError)
  assert.throws(() => workChange(workChange(draft), undefined), WorkError)
})

test('projects require a title, category and photo', () => {
  for (const invalid of [{ title: ' ' }, { product: '' }, { image: null }, { image: new Blob() }]) {
    assert.throws(() => workChange({ ...draft, ...invalid }), WorkError)
  }
  assert.equal(workChange({ ...draft, product: 'other' }).product, 'other')
})
