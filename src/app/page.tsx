import Hero from '@/components/sections/Hero'
import TrustStrip from '@/components/sections/TrustStrip'
import ServicesGrid from '@/components/sections/ServicesGrid'
import PortfolioPreview from '@/components/sections/PortfolioPreview'
import OrelProfile from '@/components/sections/OrelProfile'
import ProcessTimeline from '@/components/sections/ProcessTimeline'
import ReviewCarousel from '@/components/sections/ReviewCarousel'
import ServiceAreaMap from '@/components/sections/ServiceAreaMap'
import CTABanner from '@/components/sections/CTABanner'

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustStrip />
      <ServicesGrid />
      <PortfolioPreview />
      <OrelProfile />
      <ProcessTimeline />
      <ReviewCarousel />
      <ServiceAreaMap />
      <CTABanner />
    </div>
  )
}
