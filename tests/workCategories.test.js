import test from 'node:test'
import assert from 'node:assert/strict'
import { groupWork } from '../src/lib/workCategories.js'

const services = [{ id: 'shirts', title: 'T-shirt printing' }, { id: 'mugs', title: 'Mugs' }]
const works = [{ id: 'one', product: 'shirts' }, { id: 'two', product: 'mugs' }, { id: 'three', product: 'shirts' }]

test('each project remains a separate choice within its category', () => {
  const { categories, visible } = groupWork(works, services, 'shirts')
  assert.deepEqual(categories, [
    { id: 'shirts', count: 2, title: 'T-shirt printing' },
    { id: 'mugs', count: 1, title: 'Mugs' },
  ])
  assert.deepEqual(visible.map(item => item.work.id), ['one', 'three'])
  assert.deepEqual(groupWork(works, services).visible.map(item => item.work), works)
})

test('renaming or deleting a service keeps its work available with a valid quote choice', () => {
  const renamed = [{ id: 'shirts', title: 'Custom tees' }]
  const { visible, active } = groupWork(works, renamed, 'mugs')
  assert.equal(active, '')
  assert.equal(visible[0].label, 'Custom tees')
  assert.equal(visible[1].category, 'other')
  assert.equal(visible[1].label, 'Other projects')
  assert.equal(groupWork(works, renamed, 'other').visible[0].work, works[1])
  assert.deepEqual(groupWork([], services, 'shirts'), { categories: [], active: '', visible: [] })
})
