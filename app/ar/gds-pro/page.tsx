import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'
import { buildLocalizedMetadata } from '@/lib/seo'

export const metadata: Metadata = buildLocalizedMetadata({
  routePath: '/gds-pro',
  locale: 'ar',
  title: 'GDS Pro — أتمتة الجوازات والهوية الوطنية الخليجية والإقامة | FlyO2.com',
  description:
    'تخلّص من أخطاء الإدخال اليدوي ورسوم تعديل الأسماء وغرامات ADM لنقص بيانات التواصل SSR. امسح جوازات السفر والهوية الوطنية الخليجية وبطاقة الإقامة إلى أوامر أماديوس (1A) وسيبر (1S) محلياً 100% داخل Chrome.',
})

export default function ArabicGdsProPage() {
  return <Flyo2SolutionView slug="gds-pro" initialLocale="ar" />
}
