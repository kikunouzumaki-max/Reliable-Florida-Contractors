import React from 'react'
import { Metadata } from 'next'
import ServicesGrid from '@/components/sections/ServicesGrid'
import CTABanner from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  title: 'Renovation Services Fort Lauderdale',
  description: 'From luxury kitchen remodeling to master bathroom renovations and home additions, RFC delivers expert general contracting with unmatched communication.',
}

const ServicesHub = () => {
  return (
    <div className="pt-20">
      <ServicesGrid />
      <div className="bg-white py-12">
        <div className="container mx-auto px-6 text-center">
            <p className="font-body text-neutral-400 italic text-sm">
                Each of our services includes full permit management, dedicated project oversight, and our 5-star quality guarantee.
            </p>
        </div>
      </div>
      <CTABanner />
    </div>
  )
}

export default ServicesHub
