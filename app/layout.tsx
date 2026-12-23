import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import Script from 'next/script'
import {
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Outfit,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import { buildAlternates, DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/seo'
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

const GTM_ID = 'GTM-WQT755FZ'
const DEFAULT_TITLE = 'FlyO2.com — Smart Automation Infrastructure for Modern Travel'
const DEFAULT_DESCRIPTION =
  'From GDS contracts to live OTAs—smart automation infrastructure built for modern travel solutions: custom OTAs, Amadeus & Sabre incentives, GDS Pro, and IATA EasyPay setup.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | FlyO2.com',
  },
  description: DEFAULT_DESCRIPTION,
  alternates: buildAlternates('/', 'en'),
  openGraph: {
    type: 'website',
    url: '/',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: 'FlyO2.com',
    locale: 'en_US',
    alternateLocale: ['ar_SA'],
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headerStore = await headers()
  const isArabic = headerStore.get('x-flyo2-locale') === 'ar'
  const nonce = headerStore.get('x-nonce') ?? undefined

  return (
    <html
      lang={isArabic ? 'ar' : 'en'}
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${ibmPlexSansArabic.variable}`}
    >
      <body className="min-h-dvh bg-[#05070A] font-sans text-[#F8FAFC] antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            className="hidden"
            title="Google Tag Manager"
          />
        </noscript>
        <Script
          id="gtm-script"
          nonce={nonce}
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer" nonce={nonce} strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        {children}
      </body>
    </html>
  )
}
