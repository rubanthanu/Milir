'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Instagram } from 'lucide-react'
import { instagram } from '../../data/contact'
import { groupWork } from '../../lib/workCategories'
import { OfferDialog } from '../offers/OfferDialog'
import { useServices } from '../services/ServiceProvider'
import { PreviewImage } from '../ui/PreviewImage'
import { QuoteButton } from '../ui/QuoteButton'
import { WorkFilter } from '../work/WorkFilter'
import { useWork } from '../work/WorkProvider'

const pageSize = 3

function ProjectList({ projects, selected, setSelected }) {
  const [enlarged, setEnlarged] = useState(false)
  const index = Math.max(0, projects.findIndex(item => item.work.id === selected))
  const { work, category, label } = projects[index]
  const start = index - index % pageSize

  function controls() {
    const move = step => setSelected(projects[(index + step + projects.length) % projects.length].work.id)
    return (
      <div className="project-controls">
        <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={18}/></button>
        <span aria-live="polite">{index + 1} / {projects.length}</span>
        <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight size={18}/></button>
      </div>
    )
  }

  return (
    <div className="showcase-content">
      <figure>
        <button type="button" className="project-photo" aria-label={'View full photo of ' + work.title}
          onClick={() => { setSelected(work.id); setEnlarged(true) }}>
          <PreviewImage className="gallery-shot" key={work.id} width="764" height="508" loading="lazy"
            source={work.image} alt={work.alt || work.title}/>
          <span className="offer-expand"><Expand size={16}/></span>
        </button>
        <figcaption className="mt-4" aria-live="polite">{work.caption || work.title}</figcaption>
      </figure>
      <div className="sample-list">
        <div className="flex items-center justify-between gap-2">
          <h3>Sample designs</h3>
          {projects.length > pageSize && controls()}
        </div>
        {projects.slice(start, start + pageSize).map(({ work: entry, label: service }) => (
          <button key={entry.id} className="sample-row" aria-pressed={work.id === entry.id}
            onClick={() => setSelected(entry.id)}>
            <PreviewImage source={entry.image} width="64" height="64" loading="lazy" />
            <span>{entry.title}<small>{service}</small></span>
            <ArrowRight aria-hidden="true"/>
          </button>
        ))}
        <QuoteButton className="text-action mt-8" serviceId={category}
          details={'I like the ' + work.title + ' sample on your website. '}>
          Get a quote for a similar design <ArrowUpRight size={20} />
        </QuoteButton>
      </div>
      {enlarged && (
        <OfferDialog title={work.title} onClose={() => setEnlarged(false)} wide>
          <div className="offer-full-image"><PreviewImage source={work.image} alt={work.alt || work.title}/></div>
          <div className="project-viewer-footer">
            <strong>{label}</strong>
            {projects.length > 1 && controls()}
          </div>
          {work.caption && <p className="project-caption">{work.caption}</p>}
        </OfferDialog>
      )}
    </div>
  )
}

export function Gallery() {
  const { works } = useWork()
  const { allServices } = useServices()
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState('')

  useEffect(() => {
    const project = new URLSearchParams(window.location.search).get('project')
    if (project) setSelected(project)
  }, [])

  function filterProjects(id) {
    setSelected('')
    setFilter(id)
  }

  const { categories, active, visible } = groupWork(works, allServices, filter)

  return (
    <section className="showcase" id="work" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-header flex flex-wrap items-center justify-between gap-5">
          <h2 id="gallery-title">Our work</h2>
          <a className="text-action" href={instagram} target="_blank" rel="noopener noreferrer">
            <Instagram size={20} /> See our Instagram <ArrowUpRight size={18}/>
          </a>
        </div>
        {visible.length ? <>
          <WorkFilter gallery categories={categories} active={active} count={works.length} onChange={filterProjects}/>
          <ProjectList key={active} projects={visible} selected={selected} setSelected={setSelected}/>
        </> : <p>We’ll share more projects here soon.</p>}
      </div>
    </section>
  )
}
