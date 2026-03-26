import React from 'react'
import { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { services } from '@/lib/data/services'
import { projects } from '@/lib/data/projects'
import { reviews } from '@/lib/data/reviews'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { ReviewCard } from '@/components/ui/ReviewCard'
import CTABanner from '@/components/sections/CTABanner'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { JsonLd } from '@/components/seo/JsonLd'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return { title: 'Service Not Found' }

  return {
    title: `${service.title} in Fort Lauderdale`,
    description: service.shortDesc,
  }
}

const ServiceDetail = async ({ params }: ServicePageProps) => {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()

  const relatedProjects = projects.filter(p => p.service === slug).slice(0, 3)
  const relatedReviews = reviews.filter(r => r.service === slug).slice(0, 3)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': service.faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a
      }
    }))
  }

  return (
    <div className="pt-24 min-h-screen">
      <JsonLd data={faqSchema} />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src={service.image} 
            alt={service.title} 
            fill 
            className="object-cover opacity-20 filter grayscale" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 via-white to-white" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6">
          <Breadcrumb 
            items={[
              { label: 'Services', href: '/services' },
              { label: service.title }
            ]} 
            className="mb-12"
          />
          
          <div className="max-w-4xl">
            <RevealWrapper delay={0}>
              <h1 className="font-display text-display-xl md:text-display-2xl text-neutral-900 mb-6">
                {service.heroHeadline}
              </h1>
              <p className="font-body text-lg md:text-xl text-neutral-500 mb-10 leading-relaxed max-w-2xl">
                {service.heroSub}
              </p>
              <Button variant="primary" size="lg" href="/quote" arrow>
                Get my free {service.title.toLowerCase()} estimate
              </Button>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Left Col: Info */}
            <div className="w-full lg:w-2/3">
              <RevealWrapper delay={100}>
                <h2 className="font-display text-display-lg text-neutral-900 mb-8">What to expect</h2>
                <div className="font-body text-neutral-600 leading-relaxed text-lg space-y-6 mb-12">
                  <p>{service.body}</p>
                </div>
                
                <h3 className="font-display text-2xl font-bold text-neutral-900 mb-8 pt-8 border-t border-neutral-100">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-16">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-4 py-3 border-b border-neutral-50">
                      <CheckCircle className="text-green-400 shrink-0" size={20} />
                      <span className="font-body text-sm font-bold text-neutral-700 uppercase tracking-widest">{feature}</span>
                    </div>
                  ))}
                </div>
              </RevealWrapper>

              {/* FAQs */}
              <RevealWrapper delay={200}>
                <h3 className="font-display text-2xl font-bold text-neutral-900 mb-8">Common Questions</h3>
                <FAQAccordion items={service.faqs} />
              </RevealWrapper>
            </div>

            {/* Right Col: Related Reviews */}
            <div className="w-full lg:w-1/3">
              <div className="sticky top-32 space-y-8">
                {relatedReviews.length > 0 && (
                  <div className="bg-neutral-50 p-8 rounded-feat border border-neutral-100">
                    <h4 className="font-display text-xl font-bold text-neutral-900 mb-8">Client Stories</h4>
                    <div className="space-y-6">
                      {relatedReviews.map(review => (
                        <ReviewCard key={review.id} review={review} className="shadow-none border-neutral-200" />
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="bg-green-400 p-8 rounded-feat text-white">
                  <h4 className="font-display text-xl font-bold mb-4">Start your remodel today.</h4>
                  <p className="text-white/80 text-sm mb-8 leading-relaxed">
                    Orel personally oversees every {service.title.toLowerCase()} project to ensure it meets our standards.
                  </p>
                  <Button variant="primary" className="w-full" href="/quote">
                    Get my free estimate
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects Portfolio */}
      {relatedProjects.length > 0 && (
        <section className="py-24 bg-neutral-50 overflow-hidden">
          <div className="container mx-auto px-6 text-center">
            <RevealWrapper delay={0} className="mb-16">
               <h2 className="font-display text-display-lg text-neutral-900 mb-6">Latest {service.title.toLowerCase()} work</h2>
               <p className="font-body text-neutral-500 max-w-xl mx-auto">
                 Browse our recent successes in {service.title.toLowerCase()} across South Florida.
               </p>
            </RevealWrapper>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 text-left mb-16">
              {relatedProjects.map((project, i) => (
                <RevealWrapper key={project.slug} delay={i * 100}>
                  <ProjectCard project={project} />
                </RevealWrapper>
              ))}
            </div>
            
            <RevealWrapper delay={300}>
              <Button variant="outline" href="/projects" arrow>
                View full portfolio
              </Button>
            </RevealWrapper>
          </div>
        </section>
      )}

      <CTABanner />
    </div>
  )
}

export default ServiceDetail
