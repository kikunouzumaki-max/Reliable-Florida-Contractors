import React from 'react'
import { Metadata } from 'next'
import { QuoteForm } from '@/components/ui/QuoteForm'
import { SectionLabel } from '@/components/ui/Badge'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { CheckCircle, ShieldCheck, Clock } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Get a Free Estimate | Reliable Florida Contractors',
  description: 'Start your remodeling project today. Fill out our simple form and Orel will call you within 2 hours with a free estimate.',
}

const QuotePage = () => {
  return (
    <div className="pt-24 min-h-screen bg-green-950 relative overflow-hidden">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            
            {/* Left Col: Sales Copy */}
            <div className="w-full lg:w-[40%]">
              <RevealWrapper delay={0}>
                  <Link href="/" className="inline-flex items-center gap-2 font-body text-xs font-bold text-white/50 hover:text-gold-400 transition-all mb-12 uppercase tracking-widest group">
                    <span className="group-hover:-translate-x-1 transition-transform">←</span> Return Home
                  </Link>
                  <SectionLabel className="mb-6">Free Estimate</SectionLabel>
                  <h1 className="font-display text-display-xl lg:text-display-2xl text-white mb-8">
                    Let's get your project on the schedule.
                  </h1>
                  <p className="font-body text-lg text-white/60 leading-relaxed mb-12">
                    South Florida construction is moving fast. Fill out these details and Orel will call you personally within 2 business hours.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-gold-500 text-white p-1 rounded-full shadow-lg shadow-gold-500/20"><CheckCircle size={16} /></div>
                      <span className="font-body text-xs font-bold text-white/80 uppercase tracking-widest">No-obligation walkthrough</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-gold-500 text-white p-1 rounded-full shadow-lg shadow-gold-500/20"><ShieldCheck size={16} /></div>
                      <span className="font-body text-xs font-bold text-white/80 uppercase tracking-widest">Firm price guarantee</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-gold-500 text-white p-1 rounded-full shadow-lg shadow-gold-500/20"><Clock size={16} /></div>
                      <span className="font-body text-xs font-bold text-white/80 uppercase tracking-widest">2-hour response time</span>
                    </div>
                  </div>

                  <div className="mt-16 pt-16 border-t border-white/10">
                    <div className="flex items-center gap-6">
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <span className="font-display text-4xl font-black text-gold-400">5.0</span>
                        </div>
                        <div>
                            <div className="font-body text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Google Rating</div>
                            <div className="text-xl text-gold-400">★★★★★</div>
                        </div>
                    </div>
                  </div>
              </RevealWrapper>
            </div>

            {/* Right Col: The Form */}
            <div className="w-full lg:w-[60%]">
              <QuoteForm />
            </div>

          </div>
        </div>
      </section>

      {/* Trust Footer for Quote Page */}
      <footer className="py-12 border-t border-white/5 bg-black/20 relative z-10">
        <div className="container mx-auto px-6 text-center">
          <p className="font-body text-[10px] text-white/30 font-bold uppercase tracking-[0.3em]">
            Reliable Florida Contractors © 2024 · Licensed & Insured · CPC123456
          </p>
        </div>
      </footer>
    </div>
  )
}

export default QuotePage
