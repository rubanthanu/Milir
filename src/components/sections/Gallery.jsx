'use client'

import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react'
import { samples } from '../../data/catalog'
import { useServices } from '../services/ServiceProvider'
import { instagram } from '../../data/contact'
import { QuoteButton } from '../ui/QuoteButton'

export function Gallery() {
  const { allServices } = useServices()
  const [index, setIndex] = useState(0)
  const sample = samples[index]
  return (
    <section className="showcase" id="work" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-header flex flex-wrap items-center justify-between gap-5">
          <h2 id="gallery-title">Our work</h2>
          <a className="text-action" href={instagram} target="_blank" rel="noopener noreferrer">
            <Instagram size={20} /> See our Instagram <ArrowUpRight size={18}/>
          </a>
        </div>
        <div className="showcase-content">
          <figure>
            <img className="gallery-shot" key={sample.id} width="764" height="508" loading="lazy"
              src={'/images/' + sample.id + '.webp'} alt={sample.alt} />
            <figcaption className="mt-4" aria-live="polite">{sample.caption}</figcaption>
          </figure>
          <div className="sample-list">
            <h3>Sample designs</h3>
            {samples.map((entry, i) => (
              <button key={entry.id} className="sample-row" aria-pressed={index === i} onClick={() => setIndex(i)}>
                <img src={'/images/' + entry.id + '.webp'} alt="" width="64" height="64" loading="lazy" />
                <span>{entry.title}<small>{allServices.find(s => entry.product === s.id)?.title}</small></span>
                <ArrowRight aria-hidden="true"/>
              </button>
            ))}
            <QuoteButton className="text-action mt-8" serviceId={allServices.some(s => s.id === sample.product) ? sample.product : 'other'}
              details={'I like the ' + sample.title + ' sample on your website. '}>
              Get a quote for a similar design <ArrowUpRight size={20} />
            </QuoteButton>
          </div>
        </div>
      </div>
    </section>
  )
}
