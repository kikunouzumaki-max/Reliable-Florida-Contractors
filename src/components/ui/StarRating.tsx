import React from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  max?: number
  className?: string
  starSize?: number
}

const StarRating: React.FC<StarRatingProps> = ({ 
  rating, 
  max = 5, 
  className, 
  starSize = 16 
}) => {
  return (
    <div className={cn('flex gap-0.5', className)}>
      {Array.from({ length: max }).map((_, i) => (
        <Star 
          key={i} 
          size={starSize} 
          className={cn(
            'fill-gold-200 text-gold-200',
            i < rating ? 'fill-gold-400 text-gold-400' : 'fill-neutral-200 text-neutral-200'
          )} 
        />
      ))}
    </div>
  )
}

export { StarRating }
