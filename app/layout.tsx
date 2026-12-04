import { Analytics } from '@vercel/analytics/next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://portofolio-khairi.vercel.app'),
  title: {
    default: 'Muhammad Khairil Zibran | Software Developer & Jasa Website UMKM',
    template: '%s | Muhammad Khairil Zibran',
  },
  description: 'Portofolio resmi Muhammad Khairil Zibran - Software Developer & Full-Stack IT Professional di Bogor. Melayani jasa pembuatan website UMKM mulai Rp 150rb, sistem IoT/RFID, dan tools bisnis gratis.',
  keywords: [
    'Muhammad Khairil Zibran',
    'Software Developer Bogor',
    'Jasa Pembuatan Website UMKM',
    'Jasa Website 150rb',
    'Full-Stack Developer Indonesia',
    'IoT RFID ESP32',
    'Next.js Developer',
    'Portfolio',
  ],
  authors: [{ name: 'Muhammad Khairil Zibran', url: 'https://portofolio-khairi.vercel.app' }],
  creator: 'Muhammad Khairil Zibran',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: 'en_US',
    url: 'https://portofolio-khairi.vercel.app',
    title: 'Muhammad Khairil Zibran | Software Developer & Jasa Website UMKM',
    description: 'Software Developer, Jasa Website UMKM mulai Rp 150rb, Tools Gratis Seller, dan Karya Digital oleh Muhammad Khairil Zibran.',
    siteName: 'MKZ Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Khairil Zibran | Software Developer & Jasa Website UMKM',
    description: 'Software Developer, Jasa Website UMKM mulai Rp 150rb, Tools Gratis Seller, dan Karya Digital.',
  },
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
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9fafb' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1117' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jetbrainsMono.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
