import React from 'react'
import { StatCounter } from '@/components/ui/StatCounter'

const TrustStrip = () => {
  const stats = [
    { value: 5.0, label: 'Google Rating', suffix: ' ★', fractionDigits: 1 },
    { value: 16, label: 'Verified Reviews', suffix: '' },
    { value: 100, label: 'Projects Completed', suffix: '+' },
    { value: 2, label: 'Response Time', suffix: ' hrs' },
  ]

  return (
    <section className="bg-white border-y border-neutral-100 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 divide-x-0 md:divide-x divide-neutral-100">
          {stats.map((stat, i) => (
            <StatCounter 
              key={i} 
              value={stat.value} 
              label={stat.label} 
              suffix={stat.suffix}
              fractionDigits={stat.fractionDigits}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustStrip
