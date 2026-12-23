import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Narendar Home Tuitions Tellapur | Home Tutors in Tellapur Hyderabad',
    template: '%s | Narendar Home Tuitions Tellapur',
  },
  description:
    'Narendar Home Tuitions Tellapur helps families enquire about one-to-one home tuition in Tellapur, Hyderabad for school classes, core subjects and CBSE, ICSE or State Board learning needs.',
  keywords: [
    'Home Tuition in Tellapur',
    'Home Tutors in Tellapur',
    'Best Home Tuition in Tellapur',
    'Home Tuition Teachers in Tellapur',
    'Private Tutors in Tellapur',
    'Personal Home Tutors in Tellapur',
    'Home Tuition for School Students in Tellapur',
    'Maths Home Tuition in Tellapur',
    'Science Home Tuition in Tellapur',
    'CBSE Home Tuition in Tellapur',
    'ICSE Home Tuition in Tellapur',
    'Class 1 to 10 Home Tuition in Tellapur',
    'One-to-One Home Tuition in Tellapur',
    'Experienced Home Tutors in Tellapur',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions',
    title: 'Narendar Home Tuitions Tellapur | Home Tutors in Tellapur Hyderabad',
    description:
      'Expert, certified home tutors for all classes, subjects and boards in Tellapur, Hyderabad areas. Personalized learning with experienced tutors. Learn Today, Lead Tomorrow.',
    images: [
      {
        url: '/images/narendar-logo.png',
        width: 1536,
        height: 1024,
        alt: 'Narendar Home Tuitions Tellapur logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narendar Home Tuitions Tellapur | Home Tutors in Tellapur Hyderabad',
    description:
      'Expert home tutors for all classes, subjects and boards in Tellapur, Hyderabad areas.',
    images: ['/images/narendar-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0A2C66',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions',
  image: `${siteUrl}/images/narendar-logo.png`,
  url: siteUrl,
  telephone: '+91-6304079622',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for families in Tellapur, Hyderabad, including nearby west Hyderabad localities.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tellapur, Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: [
    'Tellapur',
    'Ayyappa Society',
    'Kavuri Hills',
    'HITEC City',
    'Kondapur',
    'Kothaguda',
    'Khanamet',
    'Guttala Begumpet',
    'Jubilee Hills',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
