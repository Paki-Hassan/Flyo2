import type { Metadata } from 'next'
import { Flyo2PrivacyView } from '@/components/flyo2/flyo2-privacy-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/privacy-policy-GDS-Pro',
  locale: 'ar',
  title: 'سياسة الخصوصية (GDS Pro)',
  description:
    'سياسة الخصوصية (GDS Pro) لإضافة GDS Pro لمتصفح Google Chrome والمعالجة المحلية 100% داخل المتصفح.',
})

export default function ArabicPrivacyPolicyGdsProPage() {
  return <Flyo2PrivacyView initialLocale="ar" />
}
