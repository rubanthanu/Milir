'use client'
import {useState} from 'react'
import {ArrowUpRight,Check,X} from 'lucide-react'
import {allServices} from '../../data/catalog'
import {OfferDialog} from '../offers/OfferDialog'
import {useFeedback} from './FeedbackProvider'
export function Feedback(){
 const {submit}=useFeedback(),[open,setOpen]=useState(false),[stars,setStars]=useState(0),[sent,setSent]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('')
 async function send(event){
  event.preventDefault();if(busy)return
  const data=new FormData(event.currentTarget),message=String(data.get('message')||'').trim(),address=String(data.get('address')||'').trim(),wantsReply=data.has('reply')
  if(!message){setError('Please enter a message.');return}
  if(wantsReply&&!address){setError('Add a phone number or email for a reply.');return}
  setBusy(true);setError('')
  try{await submit({id:'feedback-'+crypto.randomUUID(),service:String(data.get('service')),message,stars,wantsReply,address:wantsReply?address:'',status:'New',created_at:Date.now()});setSent(true)}
  catch{setError('Could not save your feedback. Check browser storage and try again.')}
  finally{setBusy(false)}
 }
 function close(){if(!busy){setOpen(false);setSent(false);setStars(0);setError('')}}
 return <>
  <div id="feedback" className="feedback-invite">
   <div><h3>How was your order?</h3><p>Tell us what went well or what we could improve.</p></div>
   <button className="btn feedback-open" onClick={()=>setOpen(true)}>Leave feedback <ArrowUpRight size={19}/></button>
  </div>
  {open&&<OfferDialog title={sent?'Thank you for your feedback':'Leave feedback'} onClose={close} busy={busy}>
   {sent?<div className="feedback-thanks"><Check size={36}/><p>Thanks for sharing your feedback with Milir.</p><button className="btn btn-blue" onClick={close}>Done</button></div>:
    <form className="feedback-form" onSubmit={send}>
     <p>Only the Milir team will see your feedback.</p>
     <label>Service <small>(optional)</small><select name="service"><option>General feedback</option>{allServices.filter(s=>s.id!=='other').map(s=><option key={s.id}>{s.title}</option>)}</select></label>
     <fieldset><legend>How was your experience? <small>(optional)</small></legend><div className="feedback-stars">{[1,2,3,4,5].map(n=><button type="button" key={n} aria-label={n+' stars'} aria-pressed={stars===n} onClick={()=>setStars(n)}>{n<=stars?'★':'☆'}</button>)}{stars>0&&<button type="button" className="feedback-clear" onClick={()=>setStars(0)}>Clear</button>}</div></fieldset>
     <label>Your message<textarea name="message" required maxLength={1000} rows={4} placeholder="What went well? What could we do better?"/></label>
     <label className="feedback-optin"><input type="checkbox" name="reply"/> I’d like a reply from Milir</label>
     <label>Phone or email <small>(optional unless you request a reply)</small><input name="address" maxLength={110} type="text" autoComplete="email" placeholder="Your contact details"/></label>
     <p className="feedback-private">Your contact details are only stored with the message when you request a reply.</p>
     {error&&<p role="alert">{error}</p>}
     <button className="btn btn-blue" disabled={busy}>{busy?'Saving…':'Send feedback'} <ArrowUpRight size={18}/></button>
    </form>}
  </OfferDialog>}
 </>
}