import { ServiceProvider } from '../components/services/ServiceProvider'
import './globals.css'
import '../styles/studio.css'
import '../styles/offers.css'

export const metadata = {
  title: 'Milir Design — Printing, Graphic Design & Custom Gifts in Jaffna',
  description: 'Get photocopies, colour prints, personalised mugs, T-shirts, photo frames and business cards at Milir Design in Thirunelvely, Jaffna. Request a quote.',
  icons: { icon: { url: '/milir.svg', type: 'image/svg+xml' } },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-LK" data-scroll-behavior="smooth">
      <body>
        <div id="root"><ServiceProvider>{children}</ServiceProvider></div>
      </body>
    </html>
  )
}
