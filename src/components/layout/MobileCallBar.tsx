import React from 'react'
import Link from 'next/link'
import { Phone, Calculator } from 'lucide-react'

const MobileCallBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-[64px] bg-neutral-800 flex md:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
      <a 
        href="tel:+17542608034"
        className="flex-1 flex items-center justify-center gap-2 bg-green-400 text-white font-body font-bold text-sm h-full active:brightness-90 transition-all"
      >
        <Phone size={18} />
        Call Orel Now
      </a>
      <Link 
        href="/quote"
        className="flex-1 flex items-center justify-center gap-2 bg-gold-400 text-gold-700 font-body font-bold text-sm h-full active:brightness-90 transition-all"
      >
        <Calculator size={18} />
        Free Estimate
      </Link>
    </div>
  )
}

export default MobileCallBar
