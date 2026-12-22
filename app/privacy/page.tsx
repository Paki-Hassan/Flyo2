import type { Metadata } from 'next'
import { Flyo2PrivacyView } from '@/components/flyo2/flyo2-privacy-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/privacy',
  locale: 'en',
  title: 'Privacy Policy — GDS Pro & FlyO2.com',
  description:
    'Privacy Policy for GDS Pro (FlyO2.com) local browser processing and the FlyO2.com travel infrastructure platform.',
})

export default function PrivacyPage() {
  return <Flyo2PrivacyView initialLocale="en" />
}
