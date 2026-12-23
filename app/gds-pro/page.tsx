import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/gds-pro',
  locale: 'en',
  title: 'GDS Pro — Passport Data Automation | FlyO2.com',
  description:
    'Eliminate manual typing errors, name-correction fees, and missing SSR contact ADMs. Scan passports into Amadeus (1A) and Sabre (1S) commands 100% locally inside Chrome.',
})

export default function GdsProPage() {
  return <Flyo2SolutionView slug="gds-pro" initialLocale="en" />
}
