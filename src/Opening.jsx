import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, ChevronDown, Menu, Plus, X } from 'lucide-react'
import { services, whatsapp } from './catalog'
import { Logo, WhatsApp } from './Brand'

const links = [
  ['home', 'Home'], ['services', 'Services'], ['work', 'Our work'],
  ['about', 'About us'], ['contact', 'Contact'],
]

export function Header({ quote }) {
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
  }, [])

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
        <nav aria-label="Main navigation" id="navigation" className={'main-nav ' + (mobileOpen ? 'is-open' : '')}>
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
                    quote(item.id)
                  }}>
                    <img src={'/images/' + item.id + '.webp'} alt="" width="38" height="38" loading="lazy" />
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
          <button className="btn btn-blue header-quote" onClick={() => {close(); quote()}}>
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

const points = [
  ['shirts', 16.5, 45], ['frames', 76, 30], ['mugs', 81, 68.5], ['cards', 54, 88],
]

export function Hero({quote}) {
  return (
    <section className="hero overflow-hidden" aria-labelledby="intro">
      <div className="wrap hero-inner relative">
        <div className="hero-copy relative z-10">
          <h1 id="intro">We make<br />you <span className="shine">shine<svg className="rays" viewBox="0 0 68 62" aria-hidden="true">
            <path d="M5 30C7 21 12 6 15 4Q23 1 23 8L12 32Q8 35 5 30ZM23 38L48 13Q55 9 57 17Q58 20 53 24L28 43Q22 45 23 38ZM36 52L61 44Q69 43 67 51Q66 54 62 54L37 59Q31 58 36 52Z" />
          </svg></span><br />with prints.</h1>
          <p>Printing, graphic design and custom gifts from our studio in Thirunelvely, Jaffna.</p>
          <div className="hero-actions flex items-center">
            <a href="#services" className="btn btn-blue">Explore services <ArrowDown size={19} /></a>
            <a href={whatsapp('Hi Milir Design! I have a question about your printing services.')} target="_blank"
               rel="noopener noreferrer" className="btn btn-outline"><WhatsApp /> WhatsApp us</a>
          </div>
        </div>
        <div className="hero-photo" role="group" aria-label="Explore the featured products">
          <picture>
            <source media="(max-width: 700px)" srcSet="/images/milir-prints-small.webp"/>
            <img src="/images/milir-prints.webp" fetchPriority="high" width="1536" height="1024"
              alt="A framed Jaffna travel print, an Island Club T-shirt, a citrus mug and orange business cards."/>
          </picture>
          {points.map(([id, x, y]) => {
            const title = services.find(service => service.id === id).title
            return (
              <button className="hotspot group" key={id} style={{left:x+'%',top:y+'%'}}
                aria-label={'Get a quote for ' + title} onClick={() => quote(id)}>
                <span className="hotspot-circle"><Plus size={19} strokeWidth={2.4}/></span>
                <span className="hotspot-label" aria-hidden="true">{title}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
