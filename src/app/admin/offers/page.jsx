import { Logo } from '../../../components/ui/Logo'
import { OfferProvider } from '../../../components/offers/OfferProvider'
import { OfferAdmin } from '../../../components/offers/OfferAdmin'
import { ArrowUpRight } from 'lucide-react'
import './admin.css'

export const metadata = {
  title: 'Manage offers | Milir Design',
  robots: { index: false, follow: false },
}

export default function OffersAdminPage() {
  return (
    <div className="offer-admin">
      <header>
        <div className="admin-wrap">
          <Logo href="/" />
          <a className="text-action" href="/#offers">View website <ArrowUpRight size={18} /></a>
        </div>
      </header>
      <OfferProvider>
        <OfferAdmin />
      </OfferProvider>
    </div>
  )
}
