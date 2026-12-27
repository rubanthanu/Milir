'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { useServices } from '../services/ServiceProvider'
import { ServiceCard } from '../services/ServiceCard'
import { QuoteButton } from '../ui/QuoteButton'

export function Services() {
  const { services, otherServices } = useServices()
  const [expanded, setExpanded] = useState(false)
  const [position, setPosition] = useState({ start: true, end: false })
  const rail = useRef(null)
  const firstServiceId = services[0]?.id

  useLayoutEffect(() => {
    // Scroll snapping otherwise keeps the old first card in view when local cards load.
    rail.current.scrollTo({ left: 0, behavior: 'instant' })
  }, [firstServiceId])

  useEffect(() => {
    const el = rail.current
    function sync() {
      setPosition({ start: el.scrollLeft < 2, end: el.scrollWidth - el.offsetWidth - el.scrollLeft < 2 })
    }
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(el)
    el.addEventListener('scroll', sync)
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', sync)
    }
  }, [services.length, expanded])

  function slide(direction) {
    const el = rail.current
    if (el.childElementCount < 2) return
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft
    const page = Math.max(1, Math.round(el.clientWidth / step))
    el.scrollBy({left: direction * step * page})
  }

  return (
    <section id="services" aria-labelledby="services-title" className="services-section wrap">
      <div className="section-header flex items-center justify-between">
        <h2 id="services-title">Our services</h2>
        {services.length > 0 && <div className="flex items-center gap-2.5">
          <button className="toggle-all inline-flex items-center gap-1.5" aria-expanded={expanded} aria-controls="service-list"
              onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show less' : 'View all'} <ChevronDown size={17} className={expanded ? 'rotate-180' : ''}/>
          </button>
          {!expanded && services.length > 1 && <>
            <button aria-label="Previous services" className="circle-btn" onClick={() => slide(-1)} disabled={position.start}><ArrowLeft /></button>
            <button aria-label="Next services" className="circle-btn" onClick={() => slide(1)} disabled={position.end}><ArrowRight /></button>
          </>}
        </div>}
      </div>
      <div id="service-list">
        <div ref={rail} className={'services-rail ' + (expanded ? 'is-grid' : '')}>
          {services.map((item, index) => (
            <QuoteButton key={item.id} serviceId={item.id} className="service-tile group text-left" aria-label={'Explore ' + item.title}>
              <ServiceCard item={item} eager={index < 4} />
            </QuoteButton>
          ))}
        </div>
        {(expanded || !services.length) &&
          <div className="more-services">
            {otherServices.map(item => <QuoteButton key={item.id} serviceId={item.id}
              className="flex items-center justify-between gap-1 hover:text-blue">{item.title} <ArrowUpRight size={22}/></QuoteButton>)}
          </div>}
      </div>
    </section>
  )
}
