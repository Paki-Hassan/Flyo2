import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/digital-marketing',
  locale: 'en',
  title: 'Digital Marketing Built Exclusively for Travel Agencies & OTAs | FlyO2.com',
  description:
    'Bring high-intent travelers to your booking engine with bilingual Arabic & English search ads, metasearch feeds, social funnels, and ROAS booking attribution.',
})

export default function DigitalMarketingPage() {
  return <Flyo2SolutionView slug="digital-marketing" initialLocale="en" />
}
