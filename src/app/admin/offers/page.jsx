import { OfferProvider } from '../../../components/offers/OfferProvider'
import { OfferAdmin } from '../../../components/offers/OfferAdmin'

export const metadata = { title: 'Manage offers | Milir Design' }

export default function OffersAdminPage() {
  return (
    <OfferProvider>
      <OfferAdmin />
    </OfferProvider>
  )
}
