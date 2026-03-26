import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans, DM_Mono } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MobileCallBar from '@/components/layout/MobileCallBar'
import { JsonLd } from '@/components/seo/JsonLd'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-playfair',
  weight: ['600', '700'],
  style: ['normal', 'italic']
})

const dmSans = DM_Sans({ 
  subsets: ['latin'], 
  variable: '--font-dm-sans',
  weight: ['400', '500', '700']
})

const dmMono = DM_Mono({ 
  subsets: ['latin'], 
  variable: '--font-dm-mono',
  weight: ['400', '500']
})

export const metadata: Metadata = {
  title: {
    template: '%s | Reliable Florida Contractors',
    default: 'Reliable Florida Contractors | General Contractor Fort Lauderdale',
  },
  description: 'South Florida\'s trusted licensed general contractor for luxury kitchen remodeling, bathroom renovations, home additions, and garage conversions. Orel calls you back.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://reliablefloridacontractors.com',
    siteName: 'Reliable Florida Contractors',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    'name': 'Reliable Florida Contractors',
    'image': 'https://picsum.photos/seed/office/800/600',
    'url': 'https://reliablefloridacontractors.com',
    'telephone': '+17542608034',
    'priceRange': '$$$',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '802 NW 57th Ct',
      'addressLocality': 'Fort Lauderdale',
      'addressRegion': 'FL',
      'postalCode': '33309',
      'addressCountry': 'US'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 26.1224,
      'longitude': -80.1373
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday'
      ],
      'opens': '07:00',
      'closes': '19:00'
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '5.0',
      'reviewCount': '16'
    },
    'areaServed': [
      'Fort Lauderdale', 'Miami', 'Coral Springs', 'Hollywood', 'Boca Raton', 'Pompano Beach', 'Plantation', 'Deerfield Beach'
    ]
  }

  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <JsonLd data={localBusinessSchema} />
      </body>
    </html>
  )
}
