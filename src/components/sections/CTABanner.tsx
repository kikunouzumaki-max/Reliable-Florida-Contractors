import React from 'react'
import { Button } from '@/components/ui/Button'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

const CTABanner = () => {
  return (
    <section className="bg-green-400 py-24 md:py-32 overflow-hidden relative">
      {/* Abstract Design Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 rounded-full border-[40px] border-white/5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] rounded-full border-[80px] border-white/5 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <RevealWrapper delay={0}>
              <h2 className="font-display text-display-xl text-white mb-8">
                Your project doesn't have to wait any longer.
              </h2>
              <p className="font-body text-lg text-white/80 mb-12 max-w-xl mx-auto leading-relaxed">
                South Florida construction is booming. Secure your spot on our schedule and start building the vision you've been putting off.
              </p>
          </RevealWrapper>

          <RevealWrapper delay={150}>
            <div className="flex flex-col items-center gap-8">
              <Button 
                variant="primary" 
                size="lg" 
                href="/quote"
                className="shadow-xl px-12"
              >
                Yes — I want a free estimate
              </Button>
              
              <div className="flex flex-col items-center gap-4">
                <span className="font-body text-xs font-bold uppercase tracking-[0.3em] text-white/50">or reach us directly</span>
                <a 
                  href="tel:+17542608034"
                  className="font-display text-3xl md:text-4xl font-bold text-white hover:text-gold-400 transition-colors"
                >
                  +1 754-260-8034
                </a>
                <p className="font-body text-[11px] font-bold uppercase tracking-widest text-white/40">
                  MON-FRI: 7AM - 7PM · SAT: BY APPOINTMENT
                </p>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}

export default CTABanner
