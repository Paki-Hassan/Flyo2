import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'GDS Pro — أتمتة الجوازات بنقرة واحدة | FlyO2.com',
  description:
    'إضافة Google Chrome لأتمتة إدخال بيانات الجوازات بصيغ أماديوس وسيبر وإنشاء بطاقات خط السير بهوية وكالتك محلياً 100%.',
}

export default function ArabicGdsProPage() {
  return <Flyo2SolutionView slug="gds-pro" initialLocale="ar" />
}
