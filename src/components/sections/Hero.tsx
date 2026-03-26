'use client'

import React from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { Shield, MapPin, Clock, Star } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-green-950">
      {/* Background with texture/image overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070')] bg-cover bg-center opacity-20 filter grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/80 via-green-950/40 to-green-950" />
      </div>

      <div className="container relative z-10 mx-auto px-6 pt-20 pb-12 text-center">
        <div className="max-w-4xl mx-auto">
          <RevealWrapper delay={0}>
            <Badge variant="primary" className="mb-4 md:mb-6">
              ★★★★★ 5.0 · 16 Google Reviews
            </Badge>
          </RevealWrapper>
          
          <RevealWrapper delay={120}>
            <h1 className="font-display text-display-xl md:text-display-2xl text-white mb-4 md:mb-6">
              South Florida's contractor you <span className="italic">actually</span> hear back from.
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={240}>
            <p className="font-body text-body-lg md:text-xl text-white/80 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
              Full renovations, kitchens, bathrooms, garage conversions and home additions — delivered with the communication your last contractor never gave you.
            </p>
          </RevealWrapper>

          <RevealWrapper delay={360}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button variant="primary" size="lg" href="/quote" className="w-full sm:w-auto" arrow>
                Get a free estimate
              </Button>
              <Button variant="outline" size="lg" href="/projects" className="w-full sm:w-auto text-white border-white/20 hover:bg-white/10">
                See our work
              </Button>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={480}>
            <p className="font-body text-xs md:text-sm text-white/50 mb-10 md:mb-16">
              No obligation. Orel calls you back within 2 hours.
            </p>
          </RevealWrapper>

          {/* Trust Row */}
          <RevealWrapper delay={600}>
            <div className="grid grid-cols-2 lg:flex lg:flex-wrap lg:justify-center gap-y-6 md:gap-y-10 gap-x-4 md:gap-x-12 py-8 md:py-12 border-t border-white/10">
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 text-white/70">
                <Shield size={18} className="text-gold-400 shrink-0" />
                <span className="font-body text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-center md:text-left">Licensed & Insured</span>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 text-white/70">
                <MapPin size={18} className="text-gold-400 shrink-0" />
                <span className="font-body text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-center md:text-left">Broward & Miami-Dade</span>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 text-white/70">
                <Clock size={18} className="text-gold-400 shrink-0" />
                <span className="font-body text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-center md:text-left">10+ Years of Craft</span>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 text-white/70">
                <Star size={18} className="text-gold-400 shrink-0" />
                <span className="font-body text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-center md:text-left">5-Star Rated</span>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}

export default Hero
