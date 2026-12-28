import '../styles/work.css'
import { OfferProvider } from '../components/offers/OfferProvider'
import { Offers } from '../components/sections/Offers'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { Hero } from '../components/sections/Hero'
import { Services } from '../components/sections/Services'
import { Gallery } from '../components/sections/Gallery'
import { WorkProvider } from '../components/work/WorkProvider'
import { FramePreview } from '../components/sections/FramePreview'
import { About } from '../components/sections/About'
import { OrderGuide } from '../components/sections/OrderGuide'
import { FAQ } from '../components/sections/FAQ'
import { Contact } from '../components/sections/Contact'
import { QuoteProvider } from '../components/ui/QuoteProvider'

export default function HomePage() {
  return (
    <div id="home">
      <OfferProvider>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
        <QuoteProvider>
          <Header />
          <main id="main">
            <Hero />
            <Offers />
            <Services />
            <WorkProvider>
              <Gallery />
            </WorkProvider>
            <FramePreview />
            <About />
            <OrderGuide />
            <FAQ />
          </main>
          <div className="closing">
            <Contact />
            <Footer initialYear={new Date().getFullYear()} />
          </div>
        </QuoteProvider>
      </OfferProvider>
    </div>
  )
}
