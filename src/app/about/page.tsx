import React from 'react'
import { Metadata } from 'next'
import Image from 'next/image'
import OrelProfile from '@/components/sections/OrelProfile'
import ReviewCarousel from '@/components/sections/ReviewCarousel'
import CTABanner from '@/components/sections/CTABanner'
import { SectionLabel } from '@/components/ui/Badge'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { CheckCircle, ShieldCheck, Award, MessageSquare } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About RFC | Licensed Fort Lauderdale Contractor | Meet Orel',
  description: 'We built RFC because South Florida deserved better. Meet Orel and Shawn, and learn about our commitment to communication and quality.',
}

const AboutPage = () => {
  const values = [
    { title: 'Radical Communication', desc: 'No more wondering where your contractor is. We provide daily updates and Orel is reachable 7am-7pm.', icon: MessageSquare },
    { title: 'Quality Without Shortcuts', desc: 'We don\'t hide mistakes behind drywall. We build to code—and then we build beyond it.', icon: ShieldCheck },
    { title: 'Total Reliability', desc: 'If we say we\'ll be there Tuesday at 8AM, we\'ll be there Tuesday at 8AM. No excuses.', icon: Award },
  ]

  return (
    <div className="pt-24 min-h-screen">
      {/* Intro Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <RevealWrapper delay={0}>
              <SectionLabel>Our Story</SectionLabel>
              <h1 className="font-display text-display-xl md:text-display-2xl text-neutral-900 mb-8 max-w-3xl">
                We built RFC because South Florida deserved better.
              </h1>
              <div className="font-body text-lg text-neutral-600 leading-relaxed space-y-8 max-w-2xl">
                <p>
                  For years, we saw the same story: homeowners in Fort Lauderdale and Miami losing thousands to contractors who vanished mid-project or delivered "finished" work that wouldn't pass a basic inspection.
                </p>
                <p>
                  Reliable Florida Contractors was founded with a simple, radical goal: to be the contractor you actually hear back from.
                </p>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Orel Profile Section */}
      <OrelProfile />

      {/* Values Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20 text-balance">
            <RevealWrapper delay={0}>
              <SectionLabel>Our Values</SectionLabel>
              <h2 className="font-display text-display-xl text-neutral-900 mb-6">
                The RFC Standard
              </h2>
            </RevealWrapper>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((v, i) => (
              <RevealWrapper key={i} delay={i * 150} className="text-center">
                <div className="bg-green-50 text-green-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <v.icon size={32} />
                </div>
                <h3 className="font-display text-xl font-bold text-neutral-900 mb-4">{v.title}</h3>
                <p className="font-body text-neutral-500 leading-relaxed text-sm">
                  {v.desc}
                </p>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-neutral-900 text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <RevealWrapper delay={0}>
              <div className="font-display text-4xl md:text-5xl font-bold text-green-400 mb-2">100+</div>
              <div className="font-body text-[10px] font-bold uppercase tracking-widest text-white/40">Projects Completed</div>
            </RevealWrapper>
            <RevealWrapper delay={100}>
                <div className="font-display text-4xl md:text-5xl font-bold text-green-400 mb-2">5.0</div>
                <div className="font-body text-[10px] font-bold uppercase tracking-widest text-white/40">Google Rating</div>
            </RevealWrapper>
            <RevealWrapper delay={200}>
                <div className="font-display text-4xl md:text-5xl font-bold text-green-400 mb-2">10+</div>
                <div className="font-body text-[10px] font-bold uppercase tracking-widest text-white/40">Years Experience</div>
            </RevealWrapper>
            <RevealWrapper delay={300}>
                <div className="font-display text-4xl md:text-5xl font-bold text-green-400 mb-2">24h</div>
                <div className="font-body text-[10px] font-bold uppercase tracking-widest text-white/40">Lead Response</div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      <ReviewCarousel />
      <CTABanner />
    </div>
  )
}

export default AboutPage
