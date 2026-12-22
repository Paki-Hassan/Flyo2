import type { Metadata } from 'next'
import { Flyo2PrivacyView } from '@/components/flyo2/flyo2-privacy-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/privacy',
  locale: 'ar',
  title: 'سياسة الخصوصية — GDS Pro و FlyO2.com',
  description:
    'سياسة الخصوصية لإضافة GDS Pro والمعالجة المحلية 100% داخل المتصفح ومنصة FlyO2.com لتقنية السفر.',
})

export default function ArabicPrivacyPage() {
  return <Flyo2PrivacyView initialLocale="ar" />
}
