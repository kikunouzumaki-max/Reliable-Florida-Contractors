import React from 'react'
import { cn } from '@/lib/utils'

const SectionLabel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn('text-green-400 text-label-sm uppercase tracking-[0.2em] font-bold mb-4', className)}>
    {children}
  </div>
)

export { SectionLabel }
