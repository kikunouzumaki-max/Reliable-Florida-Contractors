import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { serviceAreas } from '@/lib/data/serviceAreas'
import { services } from '@/lib/data/services'
import { projects } from '@/lib/data/projects'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/Badge'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { ProjectCard } from '@/components/ui/ProjectCard'
import CTABanner from '@/components/sections/CTABanner'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { JsonLd } from '@/components/seo/JsonLd'
import { MapPin, ShieldCheck, Star } from 'lucide-react'

interface CityPageProps {
  params: Promise<{ city: string }>
}

export async function generateStaticParams() {
  return serviceAreas.map((area) => ({
    city: area.slug,
  }))
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: citySlug } = await params
  const area = serviceAreas.find((a) => a.slug === citySlug)
  if (!area) return { title: 'Area Not Found' }

  return {
    title: `General Contractor in ${area.city}, FL | Home Remodeling`,
    description: `Leading licensed general contractor in ${area.city}. Specialist in kitchen remodeling, bathroom renovations, and home additions in ${area.county} County.`,
  }
}

const CityPage = async ({ params }: CityPageProps) => {
  const { city: citySlug } = await params
  const area = serviceAreas.find((a) => a.slug === citySlug)
  if (!area) notFound()

  // Find projects near this city if possible, otherwise just show latest
  const localProjects = projects.slice(0, 3)

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    'name': `Reliable Florida Contractors - ${area.city}`,
    'telephone': '+17542608034',
    'areaServed': area.city,
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': area.city,
      'addressRegion': 'FL',
      'addressCountry': 'US'
    }
  }

  return (
    <div className="pt-24 min-h-screen">
      <JsonLd data={localBusinessSchema} />

      {/* Local Hero */}
      <section className="bg-green-950 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/miami/1200/800')] opacity-10 bg-cover bg-center" />
        <div className="container relative z-10 mx-auto px-6">
          <Breadcrumb 
            items={[{ label: 'Service Areas' }, { label: area.city }]} 
            light
            className="mb-12"
          />
          <div className="max-w-4xl">
            <RevealWrapper delay={0}>
              <div className="flex items-center gap-3 text-gold-400 mb-6 font-body text-xs font-bold uppercase tracking-widest">
                <MapPin size={16} />
                Now Serving {area.city}, Florida
              </div>
              <h1 className="font-display text-display-xl md:text-display-2xl text-white mb-8">
                The general contractor {area.city} <span className="italic">actually</span> hears back from.
              </h1>
              <p className="font-body text-lg md:text-xl text-white/70 mb-12 leading-relaxed max-w-2xl">
                Reliable Florida Contractors provides high-end remodeling and structural additions to homeowners across {area.city} and {area.county} County.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <Button variant="primary" size="lg" href="/quote" arrow>
                    Get my free estimate
                 </Button>
                 <a href="tel:+17542608034" className="flex items-center justify-center px-10 py-5 rounded-brand font-display font-bold text-white border border-white/20 hover:bg-white/10 transition-all">
                    Call Orel Direct
                 </a>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Trust & Local Context */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <RevealWrapper delay={0}>
                <h2 className="font-display text-display-lg text-neutral-900 mb-8">
                    Why {area.city} homeowners choose RFC.
                </h2>
                <div className="space-y-6 font-body text-neutral-600 leading-relaxed mb-10">
                    <p>
                        Building in {area.city} requires knowledge of local {area.county} County building codes, permit processes, and the specific structural needs of Florida homes. 
                    </p>
                    <p>
                        Orel and the RFC team have a decade of experience navigating the local requirements, ensuring your project isn't just beautiful, but 100% compliant and built to last.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4 p-4 border border-neutral-100 rounded-brand shadow-sm">
                        <ShieldCheck className="text-green-400 mt-1" />
                        <div>
                            <div className="font-display font-bold text-neutral-900">Licensed & Insured</div>
                            <p className="text-xs text-neutral-500 mt-1">Full state credentials for your peace of mind.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 border border-neutral-100 rounded-brand shadow-sm">
                        <Star className="text-green-400 mt-1" />
                        <div>
                            <div className="font-display font-bold text-neutral-900">5-Star Track Record</div>
                            <p className="text-xs text-neutral-500 mt-1">Verified reviews from your {area.city} neighbors.</p>
                        </div>
                    </div>
                </div>
            </RevealWrapper>

            <RevealWrapper delay={150} className="relative">
                <div className="rounded-feat overflow-hidden aspect-video shadow-2xl">
                    <iframe 
                      src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}&q=${area.city},FL`}
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={true} 
                      loading="lazy" 
                      title={`Google Maps - ${area.city}`}
                    />
                </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Services in this area */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <SectionLabel>What we offer</SectionLabel>
            <h2 className="font-display text-display-lg text-neutral-900 mb-6">Remodeling services in {area.city}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {services.slice(0, 3).map((service, i) => (
              <RevealWrapper key={service.slug} delay={i * 100}>
                <ServiceCard service={service} />
              </RevealWrapper>
            ))}
          </div>
          <div className="text-center">
            <Button variant="outline" href="/services">View all services</Button>
          </div>
        </div>
      </section>

      {/* Local Projects */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
           <div className="text-center mb-16 px-4">
            <SectionLabel>Our Portfolio</SectionLabel>
            <h2 className="font-display text-display-lg text-neutral-900 mb-6">Recent work near {area.city}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 text-left mb-16">
              {localProjects.map((project, i) => (
                <RevealWrapper key={project.slug} delay={i * 100}>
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

export default CityPage
