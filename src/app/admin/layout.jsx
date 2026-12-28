import { AdminHeader } from '../../components/layout/AdminHeader'
import { FeedbackProvider } from '../../components/feedback/FeedbackProvider'
import './admin.css'

export const metadata = { robots: { index: false, follow: false } }

export default function AdminLayout({ children }) {
  return (
    <div className="offer-admin">
      <FeedbackProvider>
        <AdminHeader />
        {children}
      </FeedbackProvider>
    </div>
  )
}
