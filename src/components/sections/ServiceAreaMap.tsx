import React from 'react'
import { SectionLabel } from '@/components/ui/Badge'
import { serviceAreas } from '@/lib/data/serviceAreas'
import { CheckCircle, MapPin } from 'lucide-react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

const ServiceAreaMap = () => {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <RevealWrapper delay={0}>
              <SectionLabel>Where we work</SectionLabel>
              <h2 className="font-display text-display-xl text-neutral-900 mb-6">
                Serving Broward & Miami-Dade County
              </h2>
              <p className="font-body text-neutral-500 leading-relaxed">
                From Boca Raton to Miami, RFC provides expert general contracting services across the heart of South Florida.
              </p>
          </RevealWrapper>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Map Embed */}
          <div className="w-full lg:w-3/5 rounded-feat overflow-hidden border border-neutral-100 shadow-xl h-[360px] md:h-[480px]">
            <RevealWrapper delay={100} className="h-full">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114660.18042571253!2d-80.20739095460547!3d26.122438575080033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9012720fac245%3A0x6a6b40554f0519ed!2sFort%20Lauderdale%2C%20FL!5e0!3m2!1sen!2sus!4v1711200000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps - RFC Location"
              />
            </RevealWrapper>
          </div>

          {/* Cities List */}
          <div className="w-full lg:w-2/5 px-4">
            <RevealWrapper delay={200}>
              <h3 className="font-display text-xl font-bold text-neutral-900 mb-8 flex items-center gap-3">
                <MapPin className="text-green-400" />
                Cities we serve
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-4">
                {serviceAreas.map((area) => (
                  <div key={area.slug} className="flex items-center gap-4 group">
                    <CheckCircle className="text-green-400 w-5 h-5 flex-shrink-0" />
                    <div>
                      <span className="font-body text-sm font-bold text-neutral-800 uppercase tracking-widest">{area.city}</span>
                      <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">{area.county} County</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-12 bg-green-50/50 p-6 rounded-brand border border-green-100">
                <p className="font-body text-xs text-neutral-600 leading-relaxed italic">
                  *Don't see your city? We frequently take on custom projects across broader Miami-Dade, Broward, and Palm Beach counties. Give Orel a call!
                </p>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceAreaMap
