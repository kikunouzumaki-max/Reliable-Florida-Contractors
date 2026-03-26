'use client'

import React from 'react'
import { useInView } from 'react-intersection-observer'
import { cn } from '@/lib/utils'

interface RevealWrapperProps {
  children: React.ReactNode
  className?: string
  delay?: number
  threshold?: number
}

const RevealWrapper: React.FC<RevealWrapperProps> = ({ 
  children, 
  className, 
  delay = 0, 
  threshold = 0.15 
}) => {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true,
  })

  return (
    <div
      ref={ref}
      className={cn(
        'animate-reveal',
        inView && 'in-view',
        className
      )}
      style={{ 
        animationDelay: `${delay}ms`,
        willChange: 'opacity, transform'
      }}
    >
      {children}
    </div>
  )
}

export { RevealWrapper }
