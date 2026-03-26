import React from 'react'
import { Metadata } from 'next'
import { SectionLabel } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import ServiceAreaMap from '@/components/sections/ServiceAreaMap'
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact RFC | Fort Lauderdale General Contractor',
  description: 'Ready to talk about your kitchen, bathroom, or renovation project? Contact Orel and the RFC team today. We respond within 2 hours.',
}

const ContactPage = () => {
  return (
    <div className="pt-24 min-h-screen">
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Left Col: Text & Info */}
            <div className="w-full lg:w-2/5">
              <RevealWrapper delay={0}>
                <SectionLabel>Contact Us</SectionLabel>
                <h1 className="font-display text-display-xl text-neutral-900 mb-8">
                  Let's talk about your project.
                </h1>
                <p className="font-body text-lg text-neutral-500 leading-relaxed mb-12">
                  Whether you have a full blueprint ready or just a rough idea on a napkin, Orel is here to help you navigate the process.
                </p>
                
                <div className="space-y-8 mb-16">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-50 text-green-400 p-3 rounded-brand">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="font-body text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Direct Line</div>
                      <a href="tel:+17542608034" className="font-display text-xl font-bold text-neutral-900 hover:text-green-400 transition-colors">
                        +1 754-260-8034
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-green-50 text-green-400 p-3 rounded-brand">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="font-body text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Email Orel</div>
                      <a href="mailto:orel@reliablefloridacontractors.com" className="font-display text-xl font-bold text-neutral-900 hover:text-green-400 transition-colors">
                        orel@rfc.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-green-50 text-green-400 p-3 rounded-brand">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <div className="font-body text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Main Office</div>
                      <p className="font-body text-sm font-bold text-neutral-700">
                        802 NW 57th Ct,<br />Fort Lauderdale FL 33309
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-neutral-900 p-8 rounded-feat text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <Clock className="text-gold-400" size={20} />
                        <span className="font-body text-xs font-bold uppercase tracking-widest text-white/60">Response Guarantee</span>
                    </div>
                    <p className="font-display text-lg text-white mb-4">We respond to every inquiry within 2 hours during business hours.</p>
                    <div className="flex items-center gap-2 text-gold-400 text-sm font-bold">
                        <CheckCircle size={16} />
                        7AM - 7PM, Mon-Fri
                    </div>
                </div>
              </RevealWrapper>
            </div>

            {/* Right Col: Simple Contact Form (For Phase 6 requirement) */}
            <div className="w-full lg:w-3/5">
              <RevealWrapper delay={150}>
                <div className="bg-neutral-50 p-8 md:p-12 rounded-feat border border-neutral-100 shadow-xl">
                  <h3 className="font-display text-2xl font-bold text-neutral-900 mb-8">Quick Message</h3>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Your Name</label>
                        <input className="w-full bg-white border border-neutral-200 px-5 py-4 rounded-brand outline-none focus:border-green-400 transition-colors font-body text-sm" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Phone Number</label>
                        <input className="w-full bg-white border border-neutral-200 px-5 py-4 rounded-brand outline-none focus:border-green-400 transition-colors font-body text-sm" placeholder="(555) 000-0000" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Email Address</label>
                      <input className="w-full bg-white border border-neutral-200 px-5 py-4 rounded-brand outline-none focus:border-green-400 transition-colors font-body text-sm" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Your Message</label>
                      <textarea rows={5} className="w-full bg-white border border-neutral-200 px-5 py-4 rounded-brand outline-none focus:border-green-400 transition-colors font-body text-sm resize-none" placeholder="Tell us about your project..." />
                    </div>
                    <Button type="button" className="w-full py-5">Send Message to Orel</Button>
                  </form>
                </div>
              </RevealWrapper>
            </div>
          </div>
        </div>
      </section>

      <ServiceAreaMap />
    </div>
  )
}

export default ContactPage
