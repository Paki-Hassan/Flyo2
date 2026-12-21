import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'إعداد أياتا — تفعيل EasyPay وتسوية BSP | FlyO2.com',
  description:
    'تفعيل حساب IATA EasyPay مسبق الدفع لإصدار تذاكر BSP دون ضمانات بنكية ثقيلة مع هيكلة عقود أماديوس وسيبر.',
}

export default function ArabicIataSetupPage() {
  return <Flyo2SolutionView slug="iata-setup" initialLocale="ar" />
}
