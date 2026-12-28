'use client'
import {createContext,useCallback,useContext,useEffect,useRef,useState} from 'react'
import {listFeedback,removeFeedback,saveFeedback,subscribeFeedback} from '../../lib/feedbackStore'
const Context=createContext(null)
export function FeedbackProvider({children}){
 const [items,setItems]=useState([]),[ready,setReady]=useState(false),[error,setError]=useState('')
 const version=useRef(0)
 const refresh=useCallback(async()=>{
  const request=++version.current
  try{const next=await listFeedback();if(request!==version.current)return;setItems(next.sort((a,b)=>b.created_at-a.created_at));setReady(true);setError('')}
  catch{if(request!==version.current)return;setError('Could not access feedback in this browser. Allow site storage and try again.')}
 },[])
 useEffect(()=>{refresh();const stop=subscribeFeedback(refresh);return()=>{version.current++;stop()}},[refresh])
 const submit=async item=>{await saveFeedback(item);await refresh()}
 const update=async(id,status)=>{const current=items.find(item=>item.id===id);if(current){await saveFeedback({...current,status});await refresh()}}
 const remove=async id=>{await removeFeedback(id);await refresh()}
 return <Context.Provider value={{items,ready,error,refresh,submit,update,remove}}>{children}</Context.Provider>
}
export const useFeedback=()=>useContext(Context)