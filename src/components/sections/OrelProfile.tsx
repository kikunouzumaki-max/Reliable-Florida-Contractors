import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/Badge'
import { CheckCircle } from 'lucide-react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

const OrelProfile = () => {
  const credentials = [
    'Florida State Licensed',
    'General Contractor Certified',
    '10+ Years Experience',
    'Locally Owned & Operated'
  ]

  return (
    <section className="bg-green-50 py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Image Side */}
          <div className="w-full lg:w-[45%] relative">
             <RevealWrapper delay={0}>
              <div className="relative rounded-feat overflow-hidden aspect-[4/5] shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/orel/800/1000" 
                  alt="Orel, GM of Reliable Florida Contractors" 
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-brand shadow-lg border border-neutral-100 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="text-xl">⭐</div>
                  <div className="font-body text-[11px] font-bold uppercase tracking-wider text-neutral-800">
                    Top-rated GM in South Florida
                  </div>
                </div>
              </div>
            </RevealWrapper>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-[55%]">
            <RevealWrapper delay={100}>
               <SectionLabel>Meet the team</SectionLabel>
              <h2 className="font-display text-display-xl text-neutral-900 mb-8 max-w-md">
                Meet Orel — the person responsible for your project.
              </h2>
              <div className="space-y-6 font-body text-neutral-600 leading-relaxed mb-10">
                <p>
                  Most contractors in South Florida are expert salesmen, but invisible once the demo begins. RFC was built on a different promise: one point of contact, one standard of communication, and one person who answers the phone every time.
                </p>
                <div className="border-l-2 border-green-400 pl-6 py-2 my-8">
                  <blockquote className="font-display italic text-lg text-green-700">
                    "I don't just manage projects; I build trust. My goal is for you to never wonder where your contractor is or what's happening next in your home."
                  </blockquote>
                  <cite className="block mt-4 not-italic font-bold text-sm uppercase tracking-widest text-neutral-900">— Orel, General Manager</cite>
                </div>
              </div>

              {/* Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {credentials.map((cred, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white border border-neutral-100 p-3 rounded-brand shadow-sm">
                    <CheckCircle className="text-green-400" size={18} />
                    <span className="font-body text-xs font-bold text-neutral-700 uppercase tracking-widest">{cred}</span>
                  </div>
                ))}
              </div>

              <Button variant="primary" size="lg" href="/quote" arrow>
                Get a free estimate with Orel
              </Button>
            </RevealWrapper>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrelProfile
