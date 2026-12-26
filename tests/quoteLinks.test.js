import test from 'node:test'
import assert from 'node:assert/strict'
import { email, international } from '../src/data/contact.js'
import { quoteLinks, whatsapp } from '../src/lib/quoteLinks.js'

test('WhatsApp and email open the same draft with the correct destinations', () => {
  const notes = 'Front & back + colour #2\nமிளிர்'
  const links = quoteLinks('Printing & binding', '24', '  ' + notes + '  ')
  const chat = new URL(links.whatsapp)
  const mail = new URL(links.email)

  assert.equal(chat.origin, 'https://wa.me')
  assert.equal(chat.pathname, '/' + international)
  assert.equal(mail.protocol, 'mailto:')
  assert.equal(mail.pathname, email)
  assert.equal(mail.searchParams.get('subject'), 'Quote request — Printing & binding')
  const message = chat.searchParams.get('text')
  assert.equal(message, mail.searchParams.get('body'))
  assert.equal(message, [
    'Hi Milir Design! Could you give me a quote for this project?',
    'Service: Printing & binding',
    'Quantity: 24',
    notes,
  ].join('\n'))
})

test('a request without project details ends with the quantity', () => {
  const links = quoteLinks('Custom mugs', '1', '  ')
  assert.ok(new URL(links.email).searchParams.get('body').endsWith('Quantity: 1'))
})

test('general WhatsApp enquiries preserve the full message', () => {
  const message = 'Can I print a 4 × 6 photo & frame it?'
  const url = new URL(whatsapp(message))
  assert.equal(url.searchParams.get('text'), message)
  assert.equal(url.searchParams.size, 1)
})
