'use client'

import React, { useState } from 'react'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/Badge'
import { projects } from '@/lib/data/projects'
import { cn } from '@/lib/utils'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

const PortfolioPreview = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = [
    { label: 'All', value: 'All' },
    { label: 'Kitchens', value: 'kitchen-remodeling' },
    { label: 'Bathrooms', value: 'bathroom-remodeling' },
    { label: 'Garage', value: 'garage-conversions' },
    { label: 'Additions', value: 'home-additions' },
    { label: 'Renos', value: 'full-renovations' }
  ]

  const filteredProjects = projects.filter(project => 
    activeFilter === 'All' || project.service === activeFilter
  ).slice(0, 6)

  return (
    <section className="bg-white py-24 md:py-32" id="work">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <RevealWrapper delay={0}>
            <SectionLabel>Our Portfolio</SectionLabel>
            <h2 className="font-display text-display-xl text-neutral-900 mb-8">
              Work we're proud to put our name on.
            </h2>
          </RevealWrapper>

          {/* Filter Pills */}
          <RevealWrapper delay={100}>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {filters.map((filter) => (
                <button
                  key={filter.label}
                  onClick={() => setActiveFilter(filter.value)}
                  className={cn(
                    'px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all border',
                    activeFilter === filter.value 
                      ? 'bg-green-400 border-green-400 text-white shadow-md' 
                      : 'bg-white border-neutral-200 text-neutral-500 hover:border-green-400 hover:text-green-400'
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </RevealWrapper>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-16">
          {filteredProjects.map((project, i) => (
            <RevealWrapper key={project.slug} delay={i * 50}>
              <ProjectCard project={project} />
            </RevealWrapper>
          ))}
        </div>

        <div className="flex justify-center">
           <RevealWrapper delay={300}>
            <Button variant="outline" size="lg" href="/projects">
              See all projects
            </Button>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}

export default PortfolioPreview
