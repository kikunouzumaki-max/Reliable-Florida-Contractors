import React from 'react'
import { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/data/projects'
import { reviews } from '@/lib/data/reviews'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { BeforeAfter } from '@/components/ui/BeforeAfter'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { ReviewCard } from '@/components/ui/ReviewCard'
import CTABanner from '@/components/sections/CTABanner'
import { MapPin, Calendar, DollarSign, Clock, ArrowLeft, ArrowRight } from 'lucide-react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return { title: 'Project Not Found' }

  return {
    title: `${project.title} in ${project.location}`,
    description: project.summary,
  }
}

const ProjectDetail = async ({ params }: ProjectPageProps) => {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  const relatedProjects = projects.filter(p => p.service === project.service && p.slug !== slug).slice(0, 3)
  const relatedReview = reviews.find(r => r.service === project.service)

  return (
    <div className="pt-24 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <Breadcrumb 
          items={[
            { label: 'Projects', href: '/projects' },
            { label: project.title }
          ]} 
          className="mb-12"
        />

        {/* Project Header */}
        <div className="flex flex-col lg:flex-row gap-12 lg:items-end justify-between mb-16">
          <div className="max-w-3xl">
            <RevealWrapper delay={0}>
              <h1 className="font-display text-display-xl md:text-display-2xl text-neutral-900 mb-6">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-y-4 gap-x-8">
                <div className="flex items-center gap-2 text-neutral-500 font-body text-sm">
                  <MapPin size={16} className="text-green-400" />
                  {project.location}, FL
                </div>
                <div className="flex items-center gap-2 text-neutral-500 font-body text-sm">
                  <Clock size={16} className="text-green-400" />
                  Duration: {project.duration}
                </div>
                <div className="flex items-center gap-2 text-neutral-500 font-body text-sm">
                  <DollarSign size={16} className="text-green-400" />
                  Budget: {project.budgetRange}
                </div>
              </div>
            </RevealWrapper>
          </div>
          <RevealWrapper delay={150}>
            <Button variant="primary" size="lg" href="/quote" arrow>
              Start your project
            </Button>
          </RevealWrapper>
        </div>

        {/* Before/After Section */}
        <section className="mb-24">
          <RevealWrapper delay={200}>
            <BeforeAfter before={project.before} after={project.after} />
            <div className="mt-8 bg-neutral-50 p-6 rounded-brand border border-neutral-100 italic font-body text-neutral-500 text-sm text-center">
              Drag the slider to compare the transformation.
            </div>
          </RevealWrapper>
        </section>

        {/* Project Case Study */}
        <section className="flex flex-col lg:flex-row gap-20 mb-24">
          <div className="w-full lg:w-3/5">
            <RevealWrapper delay={0}>
              <h2 className="font-display text-display-lg text-neutral-900 mb-8">The Story</h2>
              <div className="font-body text-neutral-600 leading-relaxed text-lg mb-12">
                <p>{project.summary}</p>
              </div>
              
              <h3 className="font-display text-2xl font-bold text-neutral-900 mb-8">Image Gallery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.images.map((img, i) => (
                  <div key={i} className="relative aspect-video rounded-card overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <Image 
                      src={img} 
                      alt={`${project.title} gallery ${i + 1}`} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                ))}
              </div>
            </RevealWrapper>
          </div>

          <div className="w-full lg:w-2/5">
            <div className="sticky top-32 space-y-12">
               {relatedReview && (
                <div className="bg-green-50/50 p-8 rounded-feat border border-green-100">
                  <h4 className="font-display text-xl font-bold text-neutral-900 mb-8">What they said</h4>
                  <ReviewCard review={relatedReview} className="shadow-none border-neutral-200" />
                </div>
              )}
              
              <div className="bg-neutral-900 p-8 rounded-feat text-white">
                <h4 className="font-display text-xl font-bold mb-4">Inspired by this project?</h4>
                <p className="text-white/60 text-sm mb-8 leading-relaxed">
                  We can deliver a similar transformation for your home in {project.location}. Most {project.service.replace('-', ' ')} projects start with a simple conversation.
                </p>
                <Button variant="primary" className="w-full" href="/quote">
                  Talk to Orel today
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-24 bg-neutral-50">
          <div className="container mx-auto px-6">
            <RevealWrapper delay={0} className="mb-16">
               <h2 className="font-display text-display-lg text-neutral-900 mb-4 text-center">More of our work</h2>
            </RevealWrapper>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProjects.map((p, i) => (
                <RevealWrapper key={p.slug} delay={i * 100}>
                  <ProjectCard project={p} />
                </RevealWrapper>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </div>
  )
}

export default ProjectDetail
