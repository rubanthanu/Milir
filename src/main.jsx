import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Header, Hero } from './Opening'
import { Services } from './Services'
import { Work, FramePreview } from './Collection'
import { About, OrderGuide, Questions, Contact } from './Studio'
import { QuoteDialog } from './QuoteDialog'
import './index.css'
import './studio.css'

function App() {
  const [request, setRequest] = useState(null)
  const quote = (id = '', details = '') => setRequest({ id, details })

  return (
    <div id="home">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
      <Header quote={quote}/>
      <main id="main">
        <Hero quote={quote}/>
        <Services quote={quote}/>
        <Work quote={quote}/>
        <FramePreview quote={quote}/>
        <About quote={quote}/>
        <OrderGuide quote={quote}/>
        <Questions/>
      </main>
      <Contact/>
      {request && <QuoteDialog request={request} onClose={() => setRequest(null)}/>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
