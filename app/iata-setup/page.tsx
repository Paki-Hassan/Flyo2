import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'IATA Setup — GoLite, Go Standard & Non-IATA | FlyO2.com',
  description:
    'KSA & GCC agency accreditation covering MOCI, Ministry of Tourism, ZATCA, IATA GoLite (EasyPay), Go Standard, Non-IATA pathways, and reliable IATA accounting systems for AMEX & payment gateways.',
}

export default function IataSetupPage() {
  return <Flyo2SolutionView slug="iata-setup" initialLocale="en" />
}
