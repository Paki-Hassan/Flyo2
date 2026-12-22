import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/ota-solutions',
  locale: 'ar',
  title: 'موقع OTA — تطوير مواقع حجز السفر | FlyO2.com',
  description:
    'أطلق منصة حجز سفر إلكترونية متكاملة على نطاق وكالتك مع ربط حي لأنظمة GDS و NDC والفنادق وإصدار التذاكر الآلي.',
})

export default function ArabicOtaSolutionsPage() {
  return <Flyo2SolutionView slug="ota-solutions" initialLocale="ar" />
}
