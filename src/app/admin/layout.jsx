import { AdminHeader } from '../../components/layout/AdminHeader'
import './admin.css'

export const metadata = { robots: { index: false, follow: false } }

export default function AdminLayout({ children }) {
  return (
    <div className="offer-admin">
      <AdminHeader />
      {children}
    </div>
  )
}
