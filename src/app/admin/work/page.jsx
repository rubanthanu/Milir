import { WorkAdmin } from '../../../components/work/WorkAdmin'
import { WorkProvider } from '../../../components/work/WorkProvider'
import './work.css'

export const metadata = { title: 'Manage our work | Milir Design' }

export default function WorkAdminPage() {
  return (
    <WorkProvider>
      <WorkAdmin />
    </WorkProvider>
  )
}
