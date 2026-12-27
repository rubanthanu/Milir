'use client'

import { useState } from 'react'
import { ArrowUpRight, Monitor, Pencil, Plus, Trash2 } from 'lucide-react'
import { groupWork } from '../../lib/workCategories'
import { useServices } from '../services/ServiceProvider'
import { DeleteConfirmation } from '../ui/DeleteConfirmation'
import { PreviewImage } from '../ui/PreviewImage'
import { WorkEditor } from './WorkEditor'
import { WorkFilter } from './WorkFilter'
import { useWork } from './WorkProvider'

export function WorkAdmin() {
  const { works, ready, error, refresh, save, remove } = useWork()
  const services = useServices()
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [filter, setFilter] = useState('')
  const [notice, setNotice] = useState('')
  const { categories, active, visible } = groupWork(works, services.allServices, filter)
  const problem = error || services.error
  const loaded = ready && services.ready

  async function saveEditor(item) {
    await save(item)
    setEditing(null)
    setFilter('')
    setNotice(item.title + (item.id ? ' updated.' : ' added.'))
  }

  async function deleteItem(item) {
    await remove(item)
    setDeleting(null)
    setNotice(item.title + ' deleted.')
  }

  return (
    <main className="admin-wrap catalog-admin work-admin">
      <div className="admin-title">
        <h1>Our work</h1>
        <button className="btn btn-blue" disabled={!loaded || Boolean(problem)}
          onClick={() => setEditing({ product: active })}>
          <Plus size={19}/> New project
        </button>
      </div>
      <p className="local-notice"><Monitor size={18}/>
        Local preview. Projects and photos stay in this browser. Changes won’t reach other devices.
      </p>
      {problem ? (
        <p role="alert">{problem} <button className="text-action" onClick={() => { refresh(); services.refresh() }}>Try again</button></p>
      ) : !loaded ? <p role="status">Loading projects…</p> : <>
        <div className="offer-toolbar">
          <p>{works.length} {works.length === 1 ? 'project' : 'projects'} · {categories.length} {categories.length === 1 ? 'category' : 'categories'}</p>
          <WorkFilter categories={categories} active={active} count={works.length}
            onChange={value => { setFilter(value); setNotice('') }}/>
        </div>
        <p role="status" className="offer-feedback">{notice}</p>
        {visible.length ? (
          <ul aria-label="Projects">
            {visible.map(({ work, label }) => (
              <li key={work.id} className="admin-row">
                <button className="offer-summary" onClick={() => setEditing(work)} aria-label={'Open ' + work.title}>
                  <PreviewImage source={work.image}/>
                  <span>
                    <strong>{work.title}</strong>
                    <small>{label}</small>
                  </span>
                </button>
                <div className="row-actions">
                  <a href={'/?project=' + encodeURIComponent(work.id) + '#work'} aria-label={'View ' + work.title}>
                    View <ArrowUpRight size={16}/>
                  </a>
                  <button onClick={() => setEditing(work)} aria-label={'Edit ' + work.title}><Pencil size={15}/> Edit</button>
                  <button className="delete-action" onClick={() => setDeleting(work)} aria-label={'Delete ' + work.title}>
                    <Trash2 size={16}/> Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="empty-state">Add the first project to show it in Our work.</p>}
      </>}
      {editing && <WorkEditor initial={editing} onSave={saveEditor} onClose={() => setEditing(null)}/>}
      {deleting && (
        <DeleteConfirmation kind="project" item={deleting} onClose={() => setDeleting(null)} onDelete={deleteItem}>
          and its photo will be removed from Our work in this browser. The service and other projects will stay.
        </DeleteConfirmation>
      )}
    </main>
  )
}
