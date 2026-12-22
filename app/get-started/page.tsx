import type { Metadata } from 'next'
import { Flyo2GetStartedView } from '@/components/flyo2/flyo2-get-started-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/get-started',
  locale: 'en',
  title: 'Get Started — Consultation & Onboarding | FlyO2.com',
  description:
    'Start your custom OTA build, negotiate Amadeus or Sabre incentive agreements, deploy GDS Pro, or onboard IATA EasyPay with the FlyO2.com team.',
})

export default function GetStartedPage() {
  return <Flyo2GetStartedView initialLocale="en" />
}
