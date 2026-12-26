export const phone = '077 0033 952'
export const international = '94770033952'
export const email = 'milirdesign@gmail.com'
export const instagram = 'https://www.instagram.com/milirdesign/'
export const googleMaps = 'https://maps.app.goo.gl/7i7ZuMkCMf8sCApK8'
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

export const services = [
  {
    id: 'cards', title: 'Business cards',
    description: 'Print your logo and contact details on a card you can hand to customers. We can also design the layout for you.',
    hint: 'Single or double-sided, finish, logo and contact details',
    alt: 'Cobalt and orange stacks of business cards with a white flower motif',
  },
  {
    id: 'shirts', title: 'T-shirt printing',
    description: 'Put your artwork, team name or event logo on a T-shirt. Tell us where you want the design to sit.',
    hint: 'Shirt colours, sizes and front or back print',
    alt: 'Lilac T-shirt printed with blue Good Days lettering',
  },
  {
    id: 'mugs', title: 'Custom mugs',
    description: 'Choose a classic mug or a colour-changing magic mug. Add a photo, a message or a design that wraps around it.',
    hint: 'Classic or magic mug, text and photo ideas',
    alt: 'A personalised mug with a yellow handle and a blue smiley flower',
  },
  {
    id: 'frames', title: 'Photo frames',
    description: 'Frame a graduation portrait, a family photo or a favourite print. We can help you choose a size and crop.',
    hint: 'Frame size, portrait or landscape, date needed',
    alt: 'Wedding photo in a black frame with a white mount',
  },
  {
    id: 'banners', title: 'Banners & flex',
    description: 'Print a large banner for a shopfront, celebration or event. Include the space you want to cover so we can plan the lettering.',
    hint: 'Width, height, location and event date',
    alt: 'A blue Surf Fest banner printed with an ocean wave',
  },
  {
    id: 'design', title: 'Graphic design',
    description: 'Start with a rough idea, a reference or text. We can turn it into artwork for a print, gift or social post.',
    hint: 'What you are making, the wording, colours and style',
    alt: 'A colour swatch book over a fruit illustration proof',
  },
  {
    id: 'ids', title: 'ID cards',
    description: 'Create staff IDs, student cards, membership cards or passes for your next event. Let us know if you need different names and photos.',
    hint: 'Card type, number of people and layout requirements',
    alt: 'Two printed staff passes with blue lanyards',
  },
  {
    id: 'binding', title: 'Printing & binding',
    description: 'Print PDFs, reports and dissertations in colour or black and white. Ask about hard covers for a bound copy.',
    hint: 'Paper size, page count, colour and binding style',
    alt: 'Navy hardbound dissertation with gold lettering',
  },
]

export const otherServices = [
  { id: 'calendars', title: 'Calendars' },
  { id: 'awards', title: 'Shields & awards' },
  { id: 'gifts', title: 'Custom gifts' },
  { id: 'other', title: 'Other project' },
]
export const allServices = [...services, ...otherServices]

export const samples = [
  {
    id: 'island', product: 'shirts', title: 'Island Club',
    alt: 'Blue wave and palm print on the back of a cream T-shirt by the sea',
    caption: 'A single blue ink turns a cream T-shirt into a souvenir of the coast.',
  },
  {
    id: 'nila', product: 'cards', title: 'Nila',
    alt: 'Cream and red business cards with a hibiscus print',
    caption: 'A bright red hibiscus on one side and a simple sunburst on the other.',
  },
  {
    id: 'floral', product: 'mugs', title: 'In bloom',
    alt: 'A pair of ceramic mugs with colourful wraparound flower prints',
    caption: 'Oversized flowers wrap around a matching pair of mugs.',
  },
]
