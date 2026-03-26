'use client'

import React, { useState } from 'react'
import { projects } from '@/lib/data/projects'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { SectionLabel } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import CTABanner from '@/components/sections/CTABanner'
import { Breadcrumb } from '@/components/ui/Breadcrumb'

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = [
    { label: 'All', value: 'All' },
    { label: 'Kitchens', value: 'kitchen-remodeling' },
    { label: 'Bathrooms', value: 'bathroom-remodeling' },
    { label: 'Garage', value: 'garage-conversions' },
    { label: 'Additions', value: 'home-additions' },
    { label: 'Renovations', value: 'full-renovations' }
  ]

  const filteredProjects = projects.filter(project => 
    activeFilter === 'All' || project.service === activeFilter
  )

  return (
    <div className="pt-24 min-h-screen">
      <section className="bg-neutral-50 py-20 pb-12">
        <div className="container mx-auto px-6">
          <Breadcrumb 
            items={[{ label: 'Projects' }]} 
            className="mb-12"
          />
          <div className="max-w-3xl">
            <RevealWrapper delay={0}>
              <SectionLabel>Our Portfolio</SectionLabel>
              <h1 className="font-display text-display-xl md:text-display-2xl text-neutral-900 mb-8">
                Work we're proud to put our name on.
              </h1>
              <p className="font-body text-lg text-neutral-500 leading-relaxed mb-12">
                Browse our recent transformations across South Florida. Each project represents our commitment to quality, communication, and craft.
              </p>
            </RevealWrapper>
          </div>

          {/* Filter Pills */}
          <RevealWrapper delay={150}>
            <div className="flex flex-wrap gap-2">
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
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-16">
            {filteredProjects.map((project, i) => (
              <RevealWrapper key={project.slug} delay={i * 50}>
                <ProjectCard project={project} />
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  )
}

export default ProjectsPage
