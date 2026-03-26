'use client'

import * as React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { LucideIcon, Loader2 } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  arrow?: boolean
  loading?: boolean
  icon?: LucideIcon
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', href, arrow, loading, icon: Icon, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-gold-400 text-neutral-900 hover:bg-white hover:text-gold-500 shadow-md transition-all duration-300',
      outline: 'border-2 border-green-400 text-green-400 bg-transparent hover:bg-green-50/10',
      ghost: 'text-green-400 hover:bg-green-50/10',
    }

    const sizes = {
      sm: 'px-3 py-1 text-[10px] md:px-4 md:py-2 md:text-sm',
      md: 'px-4 py-2 text-xs md:px-6 md:py-3 md:text-base',
      lg: 'px-5 py-2.5 text-sm md:px-8 md:py-4 md:text-lg',
    }

    const classes = cn(
      'inline-flex items-center justify-center font-body font-bold uppercase tracking-widest transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95 hover:scale-[1.02]',
      variants[variant],
      sizes[size],
      className
    )

    const content = (
      <>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {!loading && Icon && <Icon className="mr-2 h-4 w-4" />}
        {children}
        {arrow && !loading && <span className="ml-2 font-mono">→</span>}
      </>
    )

    if (href) {
      return (
        <Link href={href} className={classes}>
          {content}
        </Link>
      )
    }

    return (
      <button className={classes} ref={ref} disabled={loading} {...props}>
        {content}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }
