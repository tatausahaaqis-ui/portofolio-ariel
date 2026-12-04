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
  title: 'Muhammad Khairil Zibran | IT Professional & Full-Stack Developer',
  description: 'Portfolio of Muhammad Khairil Zibran - IT Professional & Full-Stack Developer specializing in IoT systems, web development, and systems automation based in Bogor, Indonesia.',
  keywords: ['Full-Stack Developer', 'IoT', 'React', 'Next.js', 'Indonesia', 'Portfolio', 'Muhammad Khairil Zibran'],
  authors: [{ name: 'Muhammad Khairil Zibran' }],
  creator: 'Muhammad Khairil Zibran',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: 'en_US',
    title: 'Muhammad Khairil Zibran | IT Professional & Full-Stack Developer',
    description: 'Portfolio showcasing innovative digital solutions, IoT systems, and web development projects.',
    siteName: 'MKZ Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Khairil Zibran | IT Professional & Full-Stack Developer',
    description: 'Portfolio showcasing innovative digital solutions, IoT systems, and web development projects.',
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
