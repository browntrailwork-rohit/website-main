import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', display: 'swap', weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://browntrail.com'),
  title: 'Browntrail — Better Decisions. Better Journeys.',
  description: 'Discover a smarter approach to travel planning with personalized attraction recommendations, intelligent stay locations, hotel matching, and transparent pricing.',
  openGraph: {
    title: 'Browntrail — Better Decisions. Better Journeys.',
    description: 'A more considered approach to travel planning. See the best, stay in the right place, and understand what you pay.',
    type: 'website',
    images: [{ url: '/browntrail-hero.png', width: 1536, height: 1024, alt: 'Thailand’s turquoise sea and limestone cliffs' }],
  },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${cormorant.variable} antialiased font-sans`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
