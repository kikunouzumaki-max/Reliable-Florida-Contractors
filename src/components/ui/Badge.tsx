import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'outline'
}

const Badge: React.FC<BadgeProps> = ({ children, className, variant = 'primary' }) => {
  const variants = {
    primary: 'bg-green-50/15 border border-green-100/30 text-green-100',
    outline: 'border border-green-400/20 text-green-500 bg-white shadow-sm',
  }

  return (
    <span className={cn(
      'inline-flex items-center px-3 py-1 rounded-full text-label-sm font-medium tracking-widest uppercase',
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}

const SectionLabel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn('text-green-400 text-label-sm uppercase tracking-[0.2em] font-bold mb-4', className)}>
    {children}
  </div>
)

export { Badge, SectionLabel }
