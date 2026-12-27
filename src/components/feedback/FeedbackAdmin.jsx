'use client'
import {useState} from 'react'
import {Monitor,Trash2} from 'lucide-react'
import {useFeedback} from './FeedbackProvider'
const states=['New','Reviewed','Resolved']
export function FeedbackAdmin(){
 const {items,ready,error,refresh,update,remove}=useFeedback()
 const [filter,setFilter]=useState('')
 const [problem,setProblem]=useState('')
 const [busy,setBusy]=useState('')
 const fresh=items.filter(x=>x.status==='New').length
 async function change(item,status){setBusy(item.id);try{await update(item.id,status);setProblem('')}catch{setProblem('Could not save this update. Try again.')}finally{setBusy('')}}
 async function erase(item){if(!confirm('Delete this private feedback permanently?'))return;setBusy(item.id);try{await remove(item.id);setProblem('')}catch{setProblem('Could not delete this feedback. Try again.')}finally{setBusy('')}}
 return <main className="admin-wrap feedback-admin">
  <div className="admin-title"><h1>Feedback</h1><span className="feedback-count">{fresh} new</span></div>
  <p className="local-notice"><Monitor size={18}/> Local preview. Feedback is visible only in this browser.</p>
  {error?<p role="alert">{error} <button className="text-action" onClick={refresh}>Try again</button></p>:!ready?<p role="status">Loading feedback…</p>:<>
   <div className="offer-toolbar"><p>{fresh} new · {items.length} total</p><select aria-label="Filter feedback" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All feedback</option>{states.map(s=><option key={s}>{s}</option>)}</select></div>
   {problem&&<p role="alert">{problem}</p>}
   {items.filter(x=>!filter||x.status===filter).map(item=><article className="feedback-row" key={item.id}>
    <div className="feedback-meta"><strong>{item.service}</strong><span className={'feedback-status '+item.status.toLowerCase()}>{item.status}</span>{item.stars>0&&<span className="feedback-rating">{'★'.repeat(item.stars)}{'☆'.repeat(5-item.stars)} <small>{item.stars}/5</small></span>}<time dateTime={new Date(item.created_at).toISOString()}>{new Date(item.created_at).toLocaleString('en-LK')}</time></div>
    <p>{item.message}</p>
    <p className="feedback-reply">{item.wantsReply?'Reply requested · '+item.address:'No reply requested'}</p>
    <div className="feedback-actions"><label>Status<select aria-label={'Status of '+item.service} disabled={busy===item.id} value={item.status} onChange={e=>change(item,e.target.value)}>{states.map(s=><option key={s}>{s}</option>)}</select></label><button className="feedback-delete" disabled={busy===item.id} onClick={()=>erase(item)}><Trash2 size={16}/> Delete</button></div>
   </article>)}
   {ready&&!items.filter(x=>!filter||x.status===filter).length&&<p className="empty-state">No feedback yet.</p>}
  </>}
 </main>
}