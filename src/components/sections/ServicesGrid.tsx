import React from 'react'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { SectionLabel } from '@/components/ui/Badge'
import { services } from '@/lib/data/services'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

const ServicesGrid = () => {
  return (
    <section className="bg-neutral-50 py-24 md:py-32" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 px-4">
          <RevealWrapper delay={0}>
            <SectionLabel>What we build</SectionLabel>
            <h2 className="font-display text-display-xl text-neutral-900 mb-6">
              Every room. Every vision. Executed.
            </h2>
            <p className="font-body text-neutral-500 max-w-xl mx-auto leading-relaxed">
              We focus on the spaces that matter most. From high-end kitchens to functional garage conversions, our work is built to last.
            </p>
          </RevealWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <RevealWrapper key={service.slug} delay={i * 100}>
              <ServiceCard service={service} />
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
