'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ImagePlus, RectangleHorizontal, RectangleVertical, Square } from 'lucide-react'
import { QuoteButton } from '../ui/QuoteButton'

const shapes = [
  ['Landscape', RectangleHorizontal],
  ['Square', Square],
  ['Portrait', RectangleVertical],
]

export function FramePreview() {
  const [photo, setPhoto] = useState(null)
  const [error, setError] = useState('')
  const [format, setFormat] = useState('Landscape')
  const fileField = useRef(null)

  useEffect(() => () => {
    if (photo) URL.revokeObjectURL(photo)
  }, [photo])

  function showFile(event) {
    const file = event.target.files[0]
    if (!file) return
    event.target.value = ''
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPG, PNG or WebP image.')
      return
    }
    setError('')
    setPhoto(URL.createObjectURL(file))
  }

  return (
    <section className="frame-section wrap two-column" id="preview" aria-labelledby="preview-title">
      <div>
        <h2 id="preview-title">See it in a frame</h2>
        <p className="body-copy">Try your own photo and compare crops. The preview stays on your device.</p>
        <div className="shapes flex items-stretch" role="group" aria-label="Frame shape">
          {shapes.map(([name, Icon]) => (
            <button key={name} aria-pressed={format === name} onClick={() => setFormat(name)}>
              <Icon size={25} strokeWidth={1.7}/>{name}
            </button>
          ))}
        </div>
        <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Choose a photo to preview" ref={fileField} onChange={showFile} hidden/>
        <div className="flex items-center flex-wrap gap-5">
          <button className="btn btn-blue" onClick={() => fileField.current.click()}>
            <ImagePlus size={20}/>{photo ? 'Change photo' : 'Choose a photo'}
          </button>
          {photo && <button className="text-action" onClick={() => {setPhoto(null);setError('')}}>Remove photo</button>}
        </div>
        {error && <p role="alert" className="mt-3 text-red-700">{error}</p>}
        <QuoteButton className="text-action mt-7" serviceId="frames"
          details={'I would like a ' + format.toLowerCase() + ' frame. '}>
          Get a frame quote <ArrowUpRight size={19}/>
        </QuoteButton>
      </div>
      <div className="wall">
        <div className={'frame ' + format.toLowerCase()}>
          <img width="960" height="640" src={photo || '/images/sunset.webp'} loading="lazy"
            alt={photo ? 'Your photo in a ' + format.toLowerCase() + ' frame' : 'A small fishing boat on the water at sunset in a ' + format.toLowerCase() + ' frame'}
            onError={() => {
              if (photo) {
                setError('This photo could not be opened. Try another JPG, PNG or WebP.')
                setPhoto(null)
              }
            }}/>
        </div>
      </div>
    </section>
  )
}
