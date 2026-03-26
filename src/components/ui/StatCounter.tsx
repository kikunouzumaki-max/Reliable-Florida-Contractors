'use client'

import React, { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { cn } from '@/lib/utils'

interface StatCounterProps {
  value: number
  label: string
  suffix?: string
  prefix?: string
  className?: string
  fractionDigits?: number
}

const StatCounter: React.FC<StatCounterProps> = ({ 
  value, 
  label, 
  suffix = '', 
  prefix = '', 
  className,
  fractionDigits = 0
}) => {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ 
    threshold: 0.1, 
    triggerOnce: true 
  })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const end = value
    const duration = 1200
    const startTime = performance.now()

    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const currentCount = start + (end - start) * easeOutExpo(progress)

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(animate)
  }, [inView, value])

  return (
    <div ref={ref} className={cn('text-center', className)}>
      <div className="font-display text-[36px] text-green-400 font-bold leading-none">
        {prefix}{count.toLocaleString(undefined, { 
          minimumFractionDigits: fractionDigits, 
          maximumFractionDigits: fractionDigits 
        })}{suffix}
      </div>
      <div className="font-body text-[13px] text-neutral-500 mt-1 uppercase tracking-wider">
        {label}
      </div>
    </div>
  )
}

export { StatCounter }
