import type { Metadata } from 'next'
import { Flyo2SitePrivacyView } from '@/components/flyo2/flyo2-site-privacy-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/privacy-policy',
  locale: 'ar',
  title: 'سياسة الخصوصية (FlyO2.com)',
  description:
    'سياسة الخصوصية (FlyO2.com) الخاصة بزيارات الموقع وطلبات الاستشارة والتحليلات وملفات الارتباط وخدمات تقنية السفر.',
})

export default function ArabicPrivacyPolicyFlyo2Page() {
  return <Flyo2SitePrivacyView initialLocale="ar" />
}
