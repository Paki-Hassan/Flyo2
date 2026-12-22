import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'GDS Pro — Passport, GCC National ID & Iqama Automation | FlyO2.com',
  description:
    'Eliminate manual typing errors, name-correction fees, and missing SSR contact ADMs. Scan passports, GCC National IDs, and Iqama IDs into Amadeus (1A) and Sabre (1S) commands 100% locally inside Chrome.',
}

export default function GdsProPage() {
  return <Flyo2SolutionView slug="gds-pro" initialLocale="en" />
}
