import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const SITE_URL = 'https://gionaka.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Gionaka — Local Jobs, Workers, Shops & Services',
    template: '%s | Gionaka',
  },
  description:
    'Gionaka is The Digital Labour Chowk. Find local jobs, hire nearby workers and explore local shops and services through the Gionaka app.',
  keywords: [
    'Gionaka',
    'digital labour chowk',
    'find work India',
    'hire local workers',
    'daily wage jobs',
    'electrician near me',
    'plumber near me',
    'carpenter',
    'painter',
    'labour app India',
    'local shops',
    'local businesses',
    'local services',
    'service providers near me',
  ],
  authors: [{ name: 'Gionaka' }],
  creator: 'Gionaka',
  publisher: 'Gionaka',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Gionaka',
    title: 'Gionaka — The Digital Labour Chowk',
    description:
      'Find local work, hire nearby workers and explore local shops and services through Gionaka.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Gionaka — The Digital Labour Chowk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gionaka — The Digital Labour Chowk',
    description:
      'Find local jobs, workers, shops and services with Gionaka, The Digital Labour Chowk.',
    images: ['/og-image.png'],
    creator: '@gionakaxnoor',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'Gionaka',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#06b6d4',
  width: 'device-width',
  initialScale: 1,
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Gionaka',
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  description:
    'The Digital Labour Chowk, a location-based platform for local work, hiring, shops and services.',
  sameAs: [
    'https://twitter.com/gionakaxnoor',
    'https://instagram.com/gionakaxnoor',
    'https://facebook.com/gionakaxnoor',
    'https://youtube.com/@gionakaxnoor',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'support@gionaka.com',
    contactType: 'customer support',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light bg-background ${jakarta.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
           
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
        {process.env.VERCEL_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
