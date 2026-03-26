import React from 'react'
import Link from 'next/link'
import { Globe, Share2, MapPin, Mail } from 'lucide-react'
import { services } from '@/lib/data/services'

const Footer = () => {
  return (
    <footer className="bg-neutral-800 text-white/65 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Tagline */}
          <div className="space-y-6">
             <Link href="/" className="flex flex-col">
              <span className="font-display text-2xl font-bold text-white leading-none">RFC</span>
              <span className="font-body text-[10px] uppercase tracking-wider text-white/40 mt-1">
                Reliable Florida Contractors
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed max-w-xs">
              Getting it done. Reliably. South Florida's dedicated partner for renovations, additions, and quality craft.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-gold-400 hover:text-gold-900 transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-gold-400 hover:text-gold-900 transition-all">
                <Share2 size={18} />
              </a>
            </div>
            <div className="space-y-2 pt-2">
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-gold-400 mt-1 flex-shrink-0" />
                <span>802 NW 57th Ct,<br />Fort Lauderdale FL 33309</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white/45 text-[11px] font-bold uppercase tracking-widest mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-gold-400 transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white/45 text-[11px] font-bold uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-gold-400 transition-colors">About RFC</Link></li>
              <li><Link href="/projects" className="hover:text-gold-400 transition-colors">Our Projects</Link></li>
              <li><Link href="/reviews" className="hover:text-gold-400 transition-colors">Client Reviews</Link></li>
              <li><Link href="/quote" className="hover:text-gold-400 transition-colors">Get an Estimate</Link></li>
              <li><Link href="/contact" className="hover:text-gold-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-white/45 text-[11px] font-bold uppercase tracking-widest mb-6">Service Area</h4>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
              <li><Link href="/service-areas/fort-lauderdale" className="hover:text-gold-400 transition-colors">Fort Lauderdale</Link></li>
              <li><Link href="/service-areas/miami" className="hover:text-gold-400 transition-colors">Miami</Link></li>
              <li><Link href="/service-areas/coral-springs" className="hover:text-gold-400 transition-colors">Coral Springs</Link></li>
              <li><Link href="/service-areas/hollywood" className="hover:text-gold-400 transition-colors">Hollywood</Link></li>
              <li><Link href="/service-areas/boca-raton" className="hover:text-gold-400 transition-colors">Boca Raton</Link></li>
              <li><Link href="/service-areas/plantation" className="hover:text-gold-400 transition-colors">Plantation</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-top border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] opacity-60">
          <p>© {new Date().getFullYear()} Reliable Florida Contractors. Licensed & Insured.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
