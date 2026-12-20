import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Noto_Sans_Arabic, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-flyo2-sans',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-flyo2-mono',
  display: 'swap',
})

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-flyo2-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'FlyO2 | Next-Generation Travel Solutions & GDS Infrastructure',
    template: '%s | FlyO2',
  },
  description:
    'Flyo2.com builds custom OTA platforms, Amadeus & Sabre incentive strategies, GDS workflow automation, and pre-paid IATA EasyPay onboarding.',
  openGraph: {
    title: 'FlyO2 | Next-Generation Travel Solutions & GDS Infrastructure',
    description:
      'Custom OTA platforms, GDS commercial advisory, workflow automation, and IATA EasyPay onboarding for modern travel agencies.',
    siteName: 'Flyo2.com',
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
  themeColor: '#030712',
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
      className={`${plusJakartaSans.variable} ${ibmPlexMono.variable} ${notoSansArabic.variable}`}
    >
      <body className="min-h-dvh bg-[#030712] font-sans text-[#F8FAFC] antialiased">
        {children}
      </body>
    </html>
  )
}
