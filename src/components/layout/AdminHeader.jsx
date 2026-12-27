'use client'

import { useSelectedLayoutSegment } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Logo } from '../ui/Logo'

export function AdminHeader() {
  const section = useSelectedLayoutSegment()
  return (
    <header>
      <div className="admin-wrap">
        <Logo href="/" />
        <nav aria-label="Administration">
          <a href="/admin/offers/" aria-current={section === 'offers' ? 'page' : undefined}>Offers</a>
          <a href="/admin/services/" aria-current={section === 'services' ? 'page' : undefined}>Services</a>
          <a href="/admin/work/" aria-current={section === 'work' ? 'page' : undefined}>Our work</a>
        </nav>
        <a className="text-action" href={'/#' + section}>View website <ArrowUpRight size={18} /></a>
      </div>
    </header>
  )
}
