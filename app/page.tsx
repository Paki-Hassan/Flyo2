import type { Metadata } from 'next'
import { Flyo2Site } from '@/components/flyo2/flyo2-site'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/',
  locale: 'en',
  title: 'FlyO2.com — Smart Automation Infrastructure for Modern Travel',
  description:
    'From GDS contracts to live OTAs—smart automation infrastructure built for modern travel solutions: custom OTAs, Amadeus & Sabre incentives, GDS Pro, and IATA EasyPay setup.',
})

export default function HomePage() {
  return <Flyo2Site />
}
