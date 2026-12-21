import type { Metadata } from 'next'
import { Flyo2SolutionView } from '@/components/flyo2/flyo2-solution-view'

export const metadata: Metadata = {
  title: 'GDS Pro — One-Click Passport Automation | FlyO2.com',
  description:
    'Google Chrome Extension to automate Amadeus and Sabre SR DOCS / 3DOCS passport entry and generate branded itinerary cards 100% locally.',
}

export default function GdsProPage() {
  return <Flyo2SolutionView slug="gds-pro" initialLocale="en" />
}
