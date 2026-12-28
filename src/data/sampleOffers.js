import { addDays, todayInJaffna } from '../lib/offers.js'

// Seed only a new loopback preview. The public build starts empty on other hosts.
export function sampleOffers() {
  const today = todayInJaffna()
  return [
    {
      id: 14, title: 'Two mugs, two designs', service_id: 'mugs', price_lkr: 1500,
      description: 'Choose a different photo or name for each mug. One price for the pair.',
      artwork: '/images/floral.webp', starts_on: addDays(today, -3), ends_on: addDays(today, 7),
      status: 'published', featured_at: new Date().toISOString(),
    },
    {
      id: 15, title: 'Photo print & frame', service_id: 'frames', price_lkr: 950,
      description: 'One 6 × 8 inch print with a classic black frame.',
      starts_on: addDays(today, -2), ends_on: addDays(today, 5), status: 'published',
    },
    {
      id: 16, title: '100 business cards', service_id: 'cards', price_lkr: 1800,
      description: 'One design, printed on both sides.',
      starts_on: addDays(today, 10), ends_on: addDays(today, 24), status: 'published',
    },
    {
      id: 17, title: 'Team T-shirts', service_id: 'shirts', price_lkr: null,
      description: 'Personalised names on ten matching shirts.',
      starts_on: today, ends_on: addDays(today, 14), status: 'draft',
    },
  ].map(offer => ({ featured_at: null, artwork: null, ...offer, sample: true }))
}
