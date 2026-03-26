'use client'

import React from 'react'
import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FAQItem {
  q: string
  a: string
}

interface FAQAccordionProps {
  items: FAQItem[]
  className?: string
}

const FAQAccordion: React.FC<FAQAccordionProps> = ({ items, className }) => {
  return (
    <Accordion.Root 
      type="single" 
      collapsible 
      className={cn('space-y-4', className)}
    >
      {items.map((item, i) => (
        <Accordion.Item 
          key={i} 
          value={`item-${i}`}
          className="bg-white border border-neutral-200 rounded-brand overflow-hidden transition-all duration-300 data-[state=open]:shadow-md"
        >
          <Accordion.Header>
            <Accordion.Trigger className="flex items-center justify-between w-full px-6 py-5 text-left group">
              <span className="font-heading-lg text-neutral-900 group-hover:text-green-400 transition-colors">
                {item.q}
              </span>
              <ChevronDown 
                className="text-neutral-400 group-data-[state=open]:rotate-180 transition-transform duration-300" 
                size={20} 
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=open]:animate-reveal data-[state=closed]:animate-reveal-off">
            <div className="px-6 pb-6 pt-0 text-sm text-neutral-500 leading-relaxed max-w-2xl">
              {item.a}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

export { FAQAccordion }
