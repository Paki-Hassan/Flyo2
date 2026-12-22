import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/digital-marketing',
  locale: 'ar',
  title: 'تسويق رقمي مصمم خصيصاً لوكالات السفر ومواقع الحجز (OTA) | FlyO2.com',
  description:
    'اجلب المسافرين ذوي نية الشراء العالية إلى محرك حجزك عبر حملات بحث عربية وإنجليزية ومنصات مقارنة الأسعار وحملات التواصل وتتبع عائد الحجوزات ROAS.',
})

export default function ArabicDigitalMarketingPage() {
  return <Flyo2SolutionView slug="digital-marketing" initialLocale="ar" />
}
