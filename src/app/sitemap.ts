import { MetadataRoute } from 'next'
import { services } from '@/lib/data/services'
import { projects } from '@/lib/data/projects'
import { serviceAreas } from '@/lib/data/serviceAreas'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://reliablefloridacontractors.com'

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/projects',
    '/reviews',
    '/contact',
    '/quote',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const areaRoutes = serviceAreas.map((a) => ({
    url: `${baseUrl}/service-areas/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...areaRoutes]
}
