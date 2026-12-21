import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'GDS Pro — أتمتة الجوازات بنقرة واحدة ومنع غرامات ADM | FlyO2.com',
  description:
    'تخلّص من أخطاء الإدخال اليدوي ورسوم تعديل الأسماء وغرامات ADM لنقص بيانات التواصل SSR. امسح الجوازات إلى أوامر أماديوس (1A) وسيبر (1S) محلياً 100% داخل Chrome.',
}

export default function ArabicGdsProPage() {
  return <Flyo2SolutionView slug="gds-pro" initialLocale="ar" />
}
