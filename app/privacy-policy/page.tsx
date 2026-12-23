import type { Metadata } from 'next'
import { Flyo2SitePrivacyView } from '@/components/flyo2/flyo2-site-privacy-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/privacy-policy',
  locale: 'en',
  title: 'Privacy Policy (FlyO2.com)',
  description:
    'Privacy Policy (FlyO2.com) covering website visits, consultation inquiries, analytics, cookies, and travel technology services at flyo2.com.',
})

export default function PrivacyPolicyFlyo2Page() {
  return <Flyo2SitePrivacyView initialLocale="en" />
}
