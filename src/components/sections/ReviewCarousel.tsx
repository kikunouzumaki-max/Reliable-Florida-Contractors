import React from 'react'
import { ReviewCard } from '@/components/ui/ReviewCard'
import { SectionLabel } from '@/components/ui/Badge'
import { StarRating } from '@/components/ui/StarRating'
import { reviews } from '@/lib/data/reviews'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import Link from 'next/link'

const ReviewCarousel = () => {
  const featuredReviews = reviews.filter(r => r.featured).slice(0, 3)

  return (
    <section className="bg-neutral-50 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16 px-4">
          <div className="max-w-2xl">
            <RevealWrapper delay={0}>
                <SectionLabel>Client Testimonials</SectionLabel>
                <h2 className="font-display text-display-xl text-neutral-900 mb-6">
                  16 homeowners. 16 five-star reviews. No exceptions.
                </h2>
            </RevealWrapper>
          </div>
          
          <div className="flex items-center gap-6">
             <RevealWrapper delay={150} className="text-center lg:text-right">
                <div className="font-display text-[64px] font-bold text-green-400 leading-none mb-2">5.0</div>
                <StarRating rating={5} className="justify-center lg:justify-end mb-2" starSize={20} />
                <div className="font-body text-[11px] text-neutral-400 uppercase tracking-widest font-bold">
                  16 Verified Google Reviews
                </div>
             </RevealWrapper>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredReviews.map((review, i) => (
            <RevealWrapper key={review.id} delay={i * 100}>
              <ReviewCard review={review} />
            </RevealWrapper>
          ))}
        </div>

        <div className="text-center">
          <RevealWrapper delay={300}>
            <Link 
              href="/reviews" 
              className="font-body text-sm font-bold text-green-400 hover:text-green-600 transition-colors inline-flex items-center gap-2"
            >
              Read all 16 reviews <span className="font-mono">→</span>
            </Link>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}

export default ReviewCarousel
