'use client'

import { useSelectedLayoutSegment } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { useFeedback } from '../feedback/FeedbackProvider'

export function AdminHeader() {
  const section = useSelectedLayoutSegment()
  const { items, ready } = useFeedback()
  const fresh = items.filter(item => item.status === 'New').length
  return (
    <header>
      <div className="admin-wrap">
        <Logo href="/" />
        <nav aria-label="Administration">
          <a href="/admin/offers/" aria-current={section === 'offers' ? 'page' : undefined}>Offers</a>
          <a href="/admin/services/" aria-current={section === 'services' ? 'page' : undefined}>Services</a>
          <a href="/admin/work/" aria-current={section === 'work' ? 'page' : undefined}>Our work</a>
          <a href="/admin/feedback/" aria-current={section === 'feedback' ? 'page' : undefined} aria-label={fresh ? `Feedback, ${fresh} new` : 'Feedback'}>
            Feedback{ready && fresh > 0 && <span className="feedback-nav-count">({fresh})</span>}
          </a>
        </nav>
        <a className="text-action" href={'/#' + section}>View website <ArrowUpRight size={18} /></a>
      </div>
    </header>
  )
}
