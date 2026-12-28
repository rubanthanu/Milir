import { previewStore } from './previewStore.js'
const entries = previewStore('feedback')
export const listFeedback = entries.list
export const subscribeFeedback = entries.subscribe
export const saveFeedback = item => entries.write(store => store.put(item))
export const removeFeedback = id => entries.write(store => store.delete(id))