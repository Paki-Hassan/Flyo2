import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'IATA Setup — Pre-Paid EasyPay & BSP | FlyO2.com',
  description:
    'Set up Pre-Paid IATA (EasyPay) pay-as-you-go BSP settlement without heavy bank guarantees and pair with Amadeus & Sabre contracts.',
}

export default function IataSetupPage() {
  return <Flyo2SolutionView slug="iata-setup" initialLocale="en" />
}
