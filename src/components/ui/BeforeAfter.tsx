'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface BeforeAfterProps {
  before: string
  after: string
  className?: string
}

const BeforeAfter: React.FC<BeforeAfterProps> = ({ before, after, className }) => {
  const [sliderPos, setSliderPos] = useState(50)
  const [isResizing, setIsResizing] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent | TouchEvent) => {
    if (!isResizing || !containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const x = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX
    const relativeX = x - rect.left
    const percent = Math.max(0, Math.min(100, (relativeX / rect.width) * 100))
    setSliderPos(percent)
  }

  useEffect(() => {
    const handleUp = () => setIsResizing(false)
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('touchmove', handleMove)
    window.addEventListener('mouseup', handleUp)
    window.addEventListener('touchend', handleUp)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('touchmove', handleMove)
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('touchend', handleUp)
    }
  }, [isResizing])

  return (
    <div 
      ref={containerRef}
      className={cn('relative h-[400px] md:h-[600px] rounded-feat overflow-hidden cursor-ew-resize select-none border border-neutral-200 shadow-xl', className)}
      onMouseDown={() => setIsResizing(true)}
      onTouchStart={() => setIsResizing(true)}
    >
      {/* After Image (Background) */}
      <Image 
        src={after} 
        alt="After" 
        fill 
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-widest z-10">
        After
      </div>

      {/* Before Image (Foreground Clipped) */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <div className="relative w-[100vw] h-full" style={{ width: containerRef.current?.clientWidth }}>
           <Image 
            src={before} 
            alt="Before" 
            fill 
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>
      <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-widest z-10">
        Before
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)] z-20 flex items-center justify-center"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center gap-1.5 -ml-4.5 group">
          <div className="w-1 h-4 bg-green-400 rounded-full" />
          <div className="w-1 h-4 bg-green-400 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export { BeforeAfter }
