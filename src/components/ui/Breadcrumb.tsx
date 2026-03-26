import React from 'react'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
  light?: boolean
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className, light = false }) => {
  return (
    <nav className={cn('flex items-center gap-2 font-body text-[10px] font-bold uppercase tracking-widest', className)}>
      <Link href="/" className={cn('transition-colors', light ? 'text-white/40 hover:text-white' : 'text-neutral-400 hover:text-neutral-600')}>
        HOME
      </Link>
      
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <span className={cn('mx-1', light ? 'text-white/20' : 'text-neutral-300')}>/</span>
            {item.href ? (
              <Link href={item.href} className={cn('transition-colors', light ? 'text-white/40 hover:text-white' : 'text-neutral-400 hover:text-neutral-600')}>
                {item.label}
              </Link>
            ) : (
              <span className={light ? 'text-white/80' : 'text-neutral-900'}>{item.label}</span>
            )}
        </React.Fragment>
      ))}
    </nav>
  )
}

export { Breadcrumb }
