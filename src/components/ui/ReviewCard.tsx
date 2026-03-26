import React from 'react'
import { StarRating } from './StarRating'
import { Review } from '@/types'
import { cn } from '@/lib/utils'

interface ReviewCardProps {
  review: Review
  className?: string
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, className }) => {
  // Function to highlight "Orel" in the text
  const formatText = (text: string) => {
    const parts = text.split(/(Orel)/g)
    return parts.map((part, i) => 
      part === 'Orel' ? (
        <span key={i} className="text-green-600 font-semibold font-body not-italic">{part}</span>
      ) : part
    )
  }

  return (
    <div className={cn('bg-white rounded-card border border-neutral-200 p-7 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col', className)}>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">
          <div className="bg-green-50 text-green-700 font-body font-semibold w-11 h-11 rounded-full flex items-center justify-center text-sm">
            {review.initials}
          </div>
          <div>
            <h4 className="font-body font-bold text-neutral-900 text-sm leading-tight">{review.author}</h4>
            <p className="font-body text-[11px] text-neutral-500 uppercase tracking-wider">{review.role}</p>
          </div>
        </div>
        <div className="w-5 h-5 opacity-40">
           <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/></svg>
        </div>
      </div>
      
      <StarRating rating={review.rating} className="mb-4" />
      
      <blockquote className="flex-grow">
        <p className="font-display italic text-[15px] leading-relaxed text-neutral-700">
          "{formatText(review.text)}"
        </p>
      </blockquote>
      
      <div className="mt-6 pt-5 border-t border-neutral-50 flex justify-between items-center text-[10px] uppercase tracking-widest font-bold text-neutral-400">
        <span>{review.location}</span>
        <span>{review.date}</span>
      </div>
    </div>
  )
}

export { ReviewCard }
