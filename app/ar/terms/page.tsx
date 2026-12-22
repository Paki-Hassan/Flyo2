import type { Metadata } from 'next'
import { Flyo2TermsView } from '@/components/flyo2/flyo2-terms-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/terms',
  locale: 'ar',
  title: 'الشروط والأحكام — FlyO2.com و GDS Pro',
  description:
    'الشروط والأحكام المنظمة لموقع FlyO2.com وحلول تقنية السفر للمؤسسات وإضافة GDS Pro لمتصفح Google Chrome.',
})

export default function ArabicTermsPage() {
  return <Flyo2TermsView initialLocale="ar" />
}
