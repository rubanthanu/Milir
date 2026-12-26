'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Logo } from '../ui/Logo'

export function Footer({ initialYear }) {
  // Hydrate with the prerendered year, then use the visitor's local year as before.
  const [year, setYear] = useState(initialYear)
  useEffect(() => setYear(new Date().getFullYear()), [])

  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-6">
      <Logo light/>
      <small>© {year} Milir Design</small>
      <a href="#home" className="inline-flex items-center gap-2 font-medium">Back to top <ArrowUp size={18}/></a>
    </footer>
  )
}
