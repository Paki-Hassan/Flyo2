import type { Metadata, Viewport } from 'next'
import {
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Outfit,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-flyo2-display',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-flyo2-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-flyo2-mono',
  display: 'swap',
})

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-flyo2-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'FlyO2.com — Smart Automation Infrastructure for Modern Travel',
    template: '%s | FlyO2.com',
  },
  description:
    'From GDS contracts to live OTAs—smart automation infrastructure built for modern travel solutions: custom OTAs, Amadeus & Sabre incentives, GDS Pro, and IATA EasyPay setup.',
  openGraph: {
    title: 'FlyO2.com — Smart Automation Infrastructure for Modern Travel',
    description:
      'From GDS contracts to live OTAs—smart automation infrastructure built for modern travel solutions.',
    siteName: 'FlyO2.com',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#05070A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${ibmPlexSansArabic.variable}`}
    >
      <body className="min-h-dvh bg-[#05070A] font-sans text-[#F8FAFC] antialiased">
        {children}
      </body>
    </html>
  )
}
