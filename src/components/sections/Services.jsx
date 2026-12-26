'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { services, otherServices } from '../../data/catalog'
import { QuoteButton } from '../ui/QuoteButton'

export function Services() {
  const [expanded, setExpanded] = useState(false)
  const [position, setPosition] = useState({ start: true, end: false })
  const rail = useRef(null)

  useEffect(() => {
    const el = rail.current
    function sync() {
      setPosition({ start: el.scrollLeft < 2, end: el.scrollWidth - el.offsetWidth - el.scrollLeft < 2 })
    }
    const observer = new ResizeObserver(sync)
    observer.observe(el)
    el.addEventListener('scroll', sync)
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', sync)
    }
  }, [])

  function slide(direction) {
    const el = rail.current
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft
    const page = Math.max(1, Math.round(el.clientWidth / step))
    el.scrollBy({left: direction * step * page})
  }

  return (
    <section id="services" aria-labelledby="services-title" className="services-section wrap">
      <div className="section-header flex items-center justify-between">
        <h2 id="services-title">Our services</h2>
        <div className="flex items-center gap-2.5">
          <button className="toggle-all inline-flex items-center gap-1.5" aria-expanded={expanded} aria-controls="service-list"
              onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show less' : 'View all'} <ChevronDown size={17} className={expanded ? 'rotate-180' : ''}/>
          </button>
          {!expanded && <>
            <button aria-label="Previous services" className="circle-btn" onClick={() => slide(-1)} disabled={position.start}><ArrowLeft /></button>
            <button aria-label="Next services" className="circle-btn" onClick={() => slide(1)} disabled={position.end}><ArrowRight /></button>
          </>}
        </div>
      </div>
      <div id="service-list">
        <div ref={rail} className={'services-rail ' + (expanded ? 'is-grid' : '')}>
          {services.map(({id,title,alt},index) => (
            <QuoteButton key={id} serviceId={id} className="service-tile group text-left" aria-label={'Explore ' + title}>
              <span className="service-image block overflow-hidden">
                <img src={'/images/' + id + '.webp'} width="623" height="623" className="w-full object-cover transition-transform duration-500 group-hover:scale-105" alt={alt} loading={index < 4 ? 'eager' : 'lazy'}/>
              </span>
              <span className="service-title flex items-center justify-between gap-1 group-hover:text-blue">{title} <ArrowUpRight strokeWidth={1.8} /></span>
            </QuoteButton>
          ))}
        </div>
        {expanded &&
          <div className="more-services">
            {otherServices.map(item => <QuoteButton key={item.id} serviceId={item.id}
              className="flex items-center justify-between gap-1 hover:text-blue">{item.title} <ArrowUpRight size={22}/></QuoteButton>)}
          </div>}
      </div>
    </section>
  )
}
