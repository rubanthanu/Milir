import { email, international } from '../data/contact.js'

export const whatsapp = (message) => 'https://wa.me/' + international + '?text=' + encodeURIComponent(message)

export function quoteLinks(title, quantity, notes) {
  const text = [
    'Hi Milir Design! Could you give me a quote for this project?',
    'Service: ' + title,
    'Quantity: ' + quantity,
    notes.trim(),
  ].filter(Boolean).join('\n')
  const subject = encodeURIComponent('Quote request — ' + title)
  return {
    whatsapp: whatsapp(text),
    email: 'mailto:' + email + '?subject=' + subject + '&body=' + encodeURIComponent(text),
  }
}
