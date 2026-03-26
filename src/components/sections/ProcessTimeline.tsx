import React from 'react'
import { SectionLabel } from '@/components/ui/Badge'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

const ProcessTimeline = () => {
  const steps = [
    { title: 'The Assessment', desc: 'Orel visits your home, discusses your vision, and takes precise measurements.', time: 'Step 1' },
    { title: 'The Roadmap', desc: 'You receive a line-item estimate and a firm project timeline with no hidden fees.', time: 'Step 2' },
    { title: 'The Build', desc: 'RFC manages every trade under one roof. You get daily updates and weekly walkthroughs.', time: 'Step 3' },
    { title: 'The Handover', desc: 'A final intensive walkthrough with Orel ensures every detail meets our 5-star standard.', time: 'Step 4' },
  ]

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <RevealWrapper delay={0}>
              <SectionLabel>How it works</SectionLabel>
              <h2 className="font-display text-display-xl text-neutral-900 mb-6">
                A renovation process designed for peace of mind.
              </h2>
              <p className="font-body text-neutral-500 leading-relaxed">
                South Florida construction is notorious for stress. Our 4-step process is built to eliminate it entirely.
              </p>
          </RevealWrapper>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-6 left-0 right-0 h-px border-t border-dashed border-neutral-200 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <RevealWrapper key={i} delay={i * 150} className="relative flex flex-col items-center md:items-start text-center md:text-left">
                <div className="w-12 h-12 bg-green-400 text-white rounded-full flex items-center justify-center font-display text-xl font-bold mb-6 shadow-lg shadow-green-400/20">
                  {i + 1}
                </div>
                <div className="bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 inline-block">
                  {step.time}
                </div>
                <h3 className="font-display text-xl text-neutral-900 font-bold mb-3">{step.title}</h3>
                <p className="font-body text-sm text-neutral-500 leading-relaxed">
                  {step.desc}
                </p>
                
                {/* Mobile Connector */}
                {i < steps.length - 1 && (
                  <div className="h-12 w-px border-l border-dashed border-neutral-200 mt-6 md:hidden" />
                )}
              </RevealWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessTimeline
