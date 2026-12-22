import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/ota-solutions',
  locale: 'en',
  title: 'OTA Website — Custom Travel Portals | FlyO2.com',
  description:
    'Launch custom bilingual OTA booking websites on your agency domain with live GDS, NDC, hotel inventory, and automated ticketing.',
})

export default function OtaSolutionsPage() {
  return <Flyo2SolutionView slug="ota-solutions" initialLocale="en" />
}
