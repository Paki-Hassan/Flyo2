import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'التسويق الرقمي لوكالات السفر | FlyO2.com',
  description:
    'ضاعف الحجوزات المباشرة وطلبات السفر عبر السعودية والإمارات والخليج من خلال حملات البحث والتواصل الاجتماعي وتحسين محركات البحث.',
}

export default function ArabicDigitalMarketingPage() {
  return <Flyo2SolutionView slug="digital-marketing" initialLocale="ar" />
}
