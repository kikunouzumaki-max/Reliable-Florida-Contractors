import React from 'react'
import { Metadata } from 'next'
import { reviews } from '@/lib/data/reviews'
import { ReviewCard } from '@/components/ui/ReviewCard'
import { SectionLabel } from '@/components/ui/Badge'
import { StarRating } from '@/components/ui/StarRating'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import CTABanner from '@/components/sections/CTABanner'
import { JsonLd } from '@/components/seo/JsonLd'

export const metadata: Metadata = {
  title: 'Client Reviews | Why Homeowners Trust RFC',
  description: '16 homeowners. 16 five-star reviews. Read what South Florida homeowners say about working with Orel and the RFC team.',
}

const ReviewsPage = () => {
  const aggregateRatingSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': 'RFC Renovation Services',
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '5.0',
      'reviewCount': '16',
      'bestRating': '5'
    }
  }

  return (
    <div className="pt-24 min-h-screen">
      <JsonLd data={aggregateRatingSchema} />
      
      {/* Header Section */}
      <section className="bg-neutral-50 py-20 md:py-32 border-b border-neutral-100">
        <div className="container mx-auto px-6 text-center">
          <RevealWrapper delay={0}>
              <SectionLabel>Client Reviews</SectionLabel>
              <h1 className="font-display text-display-xl md:text-display-2xl text-neutral-900 mb-8">
                16 homeowners. 16 five-star reviews. <span className="text-green-400">No exceptions.</span>
              </h1>
              <div className="flex flex-col items-center gap-4 max-w-2xl mx-auto">
                <div className="flex items-end gap-4 mb-4">
                  <div className="font-display text-6xl font-bold text-green-400 leading-none">5.0</div>
                  <StarRating rating={5} starSize={24} className="mb-1" />
                </div>
                <p className="font-body text-lg text-neutral-500 leading-relaxed">
                  In an industry known for radio silence and skipped corners, we pride ourselves on being the contractor you actually hear back from.
                </p>
              </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <RevealWrapper key={review.id} delay={i * 50}>
                <ReviewCard review={review} />
              </RevealWrapper>
            ))}
          </div>
          
          <div className="mt-20 text-center bg-neutral-50 p-12 rounded-feat border border-dashed border-neutral-200">
             <div className="font-display text-xl text-neutral-900 mb-4">Want to see more?</div>
             <p className="font-body text-neutral-500 mb-8 max-w-sm mx-auto">We have a 100% 5-star track record on Google and Facebook. We invite you to check us out there as well.</p>
             <div className="flex justify-center gap-6 grayscale opacity-40">
                <div className="flex items-center gap-2 font-bold text-sm tracking-widest">GOOGLE</div>
                <div className="flex items-center gap-2 font-bold text-sm tracking-widest">FACEBOOK</div>
                <div className="flex items-center gap-2 font-bold text-sm tracking-widest">YELP</div>
             </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  )
}

export default ReviewsPage
