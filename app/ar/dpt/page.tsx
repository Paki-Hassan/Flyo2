import type { Metadata } from 'next'
import { Flyo2DptView } from '@/components/flyo2/flyo2-dpt-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/dpt',
  locale: 'ar',
  title: 'شروط معالجة البيانات (DPT) — FlyO2.com و GDS Pro',
  description:
    'شروط معالجة البيانات (DPT) المكملة للشروط والأحكام وسياسة الخصوصية لموقع FlyO2.com وإضافة GDS Pro لمتصفح Google Chrome.',
})

export default function ArabicDptPage() {
  return <Flyo2DptView initialLocale="ar" />
}
