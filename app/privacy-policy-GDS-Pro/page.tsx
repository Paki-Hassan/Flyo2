import type { Metadata } from 'next'
import { Flyo2PrivacyView } from '@/components/flyo2/flyo2-privacy-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/privacy-policy-GDS-Pro',
  locale: 'en',
  title: 'Privacy Policy (GDS Pro)',
  description:
    'Privacy Policy (GDS Pro) covering 100% local browser processing for the GDS Pro Google Chrome Extension by FlyO2.com.',
})

export default function PrivacyPolicyGdsProPage() {
  return <Flyo2PrivacyView initialLocale="en" />
}
