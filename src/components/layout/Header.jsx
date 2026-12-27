'use client'

import { useEffect, useRef, useState } from 'react'
import { preload } from 'react-dom'
import { ArrowDown, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { useServices } from '../services/ServiceProvider'
import { PreviewImage } from '../ui/PreviewImage'
import { useOffers } from '../offers/OfferProvider'
import { Logo } from '../ui/Logo'
import { useQuote } from '../ui/QuoteProvider'

const navigation = [
  ['home', 'Home'], ['services', 'Services'], ['offers', 'Offers'], ['work', 'Our work'],
  ['about', 'About us'], ['contact', 'Contact'],
]

const regularLinks = navigation.filter(([id]) => id !== 'offers')

export function Header() {
  preload('/fonts/public-sans.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })

  const { services } = useServices()
  const openQuote = useQuote()
  const { active: liveOffers } = useOffers()
  const links = liveOffers.length ? navigation : regularLinks
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [active, setActive] = useState('home')
  const header = useRef(null)
  const menuTrigger = useRef(null)
  const serviceTrigger = useRef(null)

  function close() {
    setMobileOpen(false)
    setProductsOpen(false)
  }

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id))
    function update() {
      const section = sections.findLast(el => el.getBoundingClientRect().top <= window.innerHeight * 0.3)
      const atEnd = Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight
      setActive(atEnd ? 'contact' : section?.id || 'home')
    }
    function outside(event) {
      if (!header.current.contains(event.target)) close()
    }
    function resize() {
      if (window.innerWidth >= 900) setMobileOpen(false)
    }
    update()
    window.addEventListener('scroll', update, {passive: true})
    window.addEventListener('resize', resize)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [links])

  function escape(event) {
    if (event.key !== 'Escape') return
    if (productsOpen) {
      setProductsOpen(false)
      serviceTrigger.current.focus()
    } else if (mobileOpen) {
      close()
      menuTrigger.current.focus()
    }
  }

  return (
    <header className="site-header sticky top-0 z-30 bg-white" ref={header} onKeyDown={escape}>
      <div className="wrap header-layout flex h-full items-center justify-between">
        <div onClick={close}><Logo /></div>
        <nav aria-label="Main navigation" id="navigation" className={'main-nav ' + (liveOffers.length ? 'with-offers ' : '') + (mobileOpen ? 'is-open' : '')}>
          {links.map(([id, title]) => id === 'services' ? (
            <div className="relative" key={id}>
              <button ref={serviceTrigger} aria-expanded={productsOpen} aria-controls="service-menu"
                onClick={() => setProductsOpen(!productsOpen)}
                className={'nav-link flex items-center gap-1.5 ' + (active === id ? 'active' : '')}>
                Services <ChevronDown size={16} className={productsOpen ? 'rotate-180' : ''} />
              </button>
              <div id="service-menu" className="submenu" hidden={!productsOpen}>
                {services.map(item => (
                  <button key={item.id} onClick={() => {
                    if (mobileOpen) menuTrigger.current.focus()
                    else serviceTrigger.current.focus()
                    close()
                    openQuote(item.id)
                  }}>
                    <PreviewImage source={item.image} width="38" height="38" loading="lazy" />
                    {item.title}
                  </button>
                ))}
                <a className="flex items-center justify-between font-semibold text-blue" href="#services" onClick={close}>
                  Browse services <ArrowDown size={16}/>
                </a>
              </div>
            </div>
          ) : (
            <a href={'#' + id} key={id} onClick={close} className={'nav-link ' + (active === id ? 'active' : '')}
              aria-current={active === id ? 'location' : undefined}>{title}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="btn btn-blue header-quote" onClick={() => {close(); openQuote()}}>
            Get a quote <ArrowUpRight size={20} />
          </button>
          <button className="menu-button" aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-controls="navigation" ref={menuTrigger} onClick={() => {
              if (mobileOpen) close()
              else {
                setMobileOpen(true)
                requestAnimationFrame(() => header.current.querySelector('.nav-link')?.focus({preventScroll:true}))
              }
            }}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
