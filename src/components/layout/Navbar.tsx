'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Our Work', href: '/projects' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Reviews', href: '/reviews' },
  ]

  return (
    <>
      <nav className={cn(
        'fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-[0.16,1,0.3,1]',
        'w-[95%] max-w-6xl'
      )}>
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={cn(
            'relative flex items-center justify-between px-6 py-3 md:px-8 md:py-4 rounded-full transition-all duration-500',
            'border border-white/10 backdrop-blur-xl shadow-2xl',
            isScrolled ? 'bg-green-950/80' : 'bg-green-950/40'
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-10">
            <div className="bg-gold-400 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
               <div className="w-5 h-5 bg-white rounded-sm rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold text-white leading-none tracking-tight">RFC</span>
              <span className="font-body text-[8px] uppercase tracking-[0.2em] text-white/50 transition-colors group-hover:text-gold-400">
                Reliable Florida
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="relative px-5 py-2 group overflow-hidden"
                >
                  <span className={cn(
                    'relative z-10 font-body text-[13px] font-bold uppercase tracking-widest transition-colors duration-300',
                    isActive ? 'text-white' : 'text-white/60 group-hover:text-white'
                  )}>
                    {link.name}
                  </span>
                  {isActive && (
                    <motion.div 
                      layoutId="nav-active"
                      className="absolute inset-0 bg-white/10 rounded-full"
                    />
                  )}
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gold-400 transition-all duration-300 group-hover:w-1/2 opacity-0 group-hover:opacity-100" />
                </Link>
              )
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:+17542608034" 
              className={cn(
                'group flex items-center gap-3 px-5 py-2.5 rounded-full transition-all duration-300',
                'border border-white/10 hover:border-gold-400/50 hover:bg-white/5'
              )}
            >
              <div className="bg-gold-400/20 p-1.5 rounded-full text-gold-400 group-hover:scale-110 transition-transform">
                <Phone size={14} />
              </div>
              <span className="font-body text-xs font-bold text-white/80 uppercase tracking-widest">+1 754-260-8034</span>
            </a>
            
            <Link 
              href="/quote"
              className={cn(
                'group relative flex items-center gap-3 px-6 py-2.5 rounded-full overflow-hidden shadow-2xl transition-all duration-500',
                'bg-gold-400 hover:bg-white active:scale-95'
              )}
            >
              <span className="relative z-10 font-display font-black text-xs text-neutral-900 uppercase tracking-widest group-hover:text-gold-500 transition-colors">
                Get Estimate
              </span>
              <div className="relative z-10 bg-neutral-900 text-gold-400 p-1 rounded-full group-hover:translate-x-1 transition-transform group-hover:bg-gold-500 group-hover:text-white">
                <ArrowRight size={14} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            className="lg:hidden relative z-50 p-2 text-white hover:text-gold-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-green-950 px-6 pt-32 pb-12 flex flex-col md:hidden"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
            
            <div className="relative flex flex-col gap-8 h-full">
              <div className="flex flex-col gap-4">
                <p className="text-gold-400 font-body text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Navigations</p>
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i }}
                  >
                    <Link 
                      href={link.href}
                      className={cn(
                        'font-display text-4xl font-bold text-white hover:text-gold-400 transition-colors flex items-baseline gap-4',
                        pathname === link.href && 'text-gold-400'
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-sm font-body text-white/20 font-light translate-y-[-1px]">0{i+1}</span>
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto pt-10 border-t border-white/10 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="text-white/40 font-body text-[10px] font-bold uppercase tracking-widest">Connect with Orel</p>
                  <a href="tel:+17542608034" className="text-2xl font-display font-bold text-white flex items-center gap-3">
                    <div className="bg-gold-400 p-2 rounded-xl text-neutral-900">
                      <Phone size={20} />
                    </div>
                    +1 754-260-8034
                  </a>
                </div>
                
                <Link 
                  href="/quote" 
                  className="w-full bg-gold-400 hover:bg-white py-4 rounded-full text-neutral-900 hover:text-gold-500 font-display font-black uppercase text-lg text-center shadow-gold transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Your Free Estimate
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
