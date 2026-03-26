import React from 'react'
import Link from 'next/link'
import * as Icons from 'lucide-react'
import { Service } from '@/types'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  service: Service
  className?: string
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, className }) => {
  // Dynamic icon mapping
  const iconName = service.icon.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('') as keyof typeof Icons
  const Icon = (Icons[iconName] || Icons.Wrench) as React.ElementType

  return (
    <div className={cn(
      'bg-white rounded-card border border-neutral-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group',
      className
    )}>
      <div className="bg-green-50 rounded-xl p-3 w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-green-400 transition-colors">
        <Icon className="text-green-400 w-7 h-7 group-hover:text-white transition-colors" />
      </div>
      <h3 className="font-display font-bold text-xl text-neutral-900 mb-3">{service.title}</h3>
      <p className="font-body text-sm text-neutral-500 leading-relaxed mb-8 flex-grow">
        {service.shortDesc}
      </p>
      <Link 
        href={`/services/${service.slug}`}
        className="font-body text-sm font-bold text-green-400 flex items-center gap-2 group-hover:text-green-600 transition-colors mt-auto"
      >
        Learn more 
        <span className="font-mono transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </div>
  )
}

export { ServiceCard }
