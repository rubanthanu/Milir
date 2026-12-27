import { ArrowUpRight } from 'lucide-react'
import { PreviewImage } from '../ui/PreviewImage'

export function ServiceCard({ item, eager = false }) {
  return (
    <>
      <span className="service-image block overflow-hidden">
        <PreviewImage source={item.image} width="623" height="623" alt={item.alt || item.title}
          className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading={eager ? 'eager' : 'lazy'}/>
      </span>
      <span className="service-title flex items-center justify-between gap-1 group-hover:text-blue">
        {item.title} <ArrowUpRight strokeWidth={1.8} />
      </span>
    </>
  )
}
