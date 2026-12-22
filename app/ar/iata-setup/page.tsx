import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/iata-setup',
  locale: 'ar',
  title: 'إعداد أياتا — GoLite و Go Standard و Non-IATA | FlyO2.com',
  description:
    'مرافقة شاملة لتأسيس واعتماد وكالات السفر في السعودية والخليج: التجارة والسياحة وزاتكا، مسارات GoLite و Go Standard و Non-IATA، وأنظمة محاسبة أياتا الداعمة لـ AMEX وبوابات الدفع.',
})

export default function ArabicIataSetupPage() {
  return <Flyo2SolutionView slug="iata-setup" initialLocale="ar" />
}
