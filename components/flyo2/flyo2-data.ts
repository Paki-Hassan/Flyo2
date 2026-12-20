export type Flyo2SolutionId =
  | 'custom-ota'
  | 'gds-incentives'
  | 'gds-workflow'
  | 'iata-easypay'
  | 'other'

export interface Flyo2Solution {
  id: Flyo2SolutionId
  index: string
  category: string
  timeline: string
  title: string
  summary: string
  description: string
  specs: Array<{ label: string; value: string }>
  deliverables: string[]
  cta: string
}

export const flyo2Metrics = [
  { value: '03', label: 'Global GDS rails', detail: 'Amadeus, Sabre & Travelport' },
  { value: '48h', label: 'EasyPay onboarding', detail: 'Typical document verification' },
  { value: '3–5w', label: 'Domain launch', detail: 'Custom OTA to live ticketing' },
  { value: '24/7', label: 'Advisory desk', detail: 'English & Arabic · Riyadh' },
]

export const flyo2Ecosystem = [
  'Amadeus',
  'Sabre',
  'Travelport',
  'IATA EasyPay',
  'Mada & Apple Pay',
]

export const flyo2Architecture = [
  {
    layer: 'Storefront',
    legacy: 'Static templates and manual quote emails',
    flyo2: 'Branded multi-currency OTA on your own domain with automated ticketing',
  },
  {
    layer: 'GDS Commercials',
    legacy: 'Default segment contracts left unreviewed',
    flyo2: 'Negotiated Amadeus & Sabre incentive agreements with quarterly tier oversight',
  },
  {
    layer: 'Desk Operations',
    legacy: 'Manual passport transcription across PNR screens',
    flyo2: 'Instant Passport-to-GDS (SR DOCS) automation and custom mid-office API bridges',
  },
  {
    layer: 'BSP Settlement',
    legacy: 'Working capital locked in heavy bank guarantees',
    flyo2: 'Pre-funded IATA EasyPay wallet for immediate pay-as-you-go BSP issuance',
  },
]

export const flyo2Solutions: Flyo2Solution[] = [
  {
    id: 'custom-ota',
    index: '01',
    category: 'OTA Platform',
    timeline: 'Launch in 3–5 weeks',
    title: 'Custom OTA Websites',
    summary: 'Flagship booking storefront under your agency domain.',
    description:
      'Deploy a high-speed online travel portal engineered around your brand—connected directly to live flight, stay, and transfer inventory with multi-currency checkout and automated ticketing.',
    specs: [
      { label: 'Inventory', value: 'GDS · NDC · Supplier APIs' },
      { label: 'Payments', value: 'Mada · Visa · Apple Pay' },
      { label: 'Currencies', value: 'SAR · USD · AED · EUR' },
    ],
    deliverables: [
      'Responsive booking storefront hosted on your own agency domain',
      'Live GDS and supplier API aggregation across flights, stays, and transfers',
      'Multi-currency checkout with localized Arabic and English flows',
    ],
    cta: 'Request OTA briefing',
  },
  {
    id: 'gds-incentives',
    index: '02',
    category: 'GDS Commercials',
    timeline: 'Annual & tiered agreements',
    title: 'Amadeus & Sabre Incentive Contracts',
    summary: 'Structured segment rebates and productivity tier planning.',
    description:
      'Structure competitive segment-incentive agreements with realistic productivity tiers, upfront review of clawback clauses, and disciplined quarterly commercial reporting.',
    specs: [
      { label: 'Covered networks', value: 'Amadeus · Sabre' },
      { label: 'Review cadence', value: 'Quarterly tiers' },
      { label: 'Primary focus', value: 'Segment yield' },
    ],
    deliverables: [
      'Historical segment volume audit and benchmark rate review',
      'Amadeus and Sabre contract negotiation and clause protection',
      'Quarterly productivity tracking to safeguard rebate tiers',
    ],
    cta: 'Discuss contract terms',
  },
  {
    id: 'gds-workflow',
    index: '03',
    category: 'Automation & APIs',
    timeline: '1–2 week rollout',
    title: 'GDS & Agency Workflow Integration',
    summary: 'API bridges and automated SR DOCS passport entry.',
    description:
      'Bridge Amadeus, Sabre, and Travelport APIs into your daily desk—eliminating manual keying errors with instant Passport-to-GDS (SR DOCS) automation.',
    specs: [
      { label: 'Desk tool', value: 'Passport-to-GDS (SR DOCS)' },
      { label: 'Interfaces', value: 'REST · XML · SOAP' },
      { label: 'Rollout', value: '1–2 weeks' },
    ],
    deliverables: [
      'Automated Passport-to-GDS (SR DOCS) capture for booking desks',
      'Custom REST and XML connector layers for existing mid-office systems',
      'Agent onboarding documentation and workflow handover',
    ],
    cta: 'Explore integration',
  },
  {
    id: 'iata-easypay',
    index: '04',
    category: 'IATA Settlement',
    timeline: 'Guided BSP setup',
    title: 'Pre-Paid IATA (EasyPay) Setup',
    summary: 'Pay-as-you-go BSP ticketing without heavy guarantees.',
    description:
      'Complete onboarding and configuration for IATA EasyPay accounts, allowing accredited agencies to issue BSP tickets from a pre-funded wallet instead of tying up bank guarantees.',
    specs: [
      { label: 'Model', value: 'Pre-funded pay-as-you-go' },
      { label: 'Verification', value: '48 hrs typical' },
      { label: 'Settlement', value: 'IATA BSP wallet' },
    ],
    deliverables: [
      'Eligibility check and guided IATA portal filing preparation',
      'Wallet funding workflow and daily issuance controls',
      'BSP reconciliation setup aligned for agency finance teams',
    ],
    cta: 'Start EasyPay setup',
  },
]

export const flyo2Faqs = [
  {
    question: 'Do we need a large bank guarantee to activate IATA EasyPay?',
    answer:
      'No. IATA EasyPay uses a pre-funded pay-as-you-go wallet, enabling accredited agencies to issue BSP tickets immediately without tying up substantial bank guarantee collateral.',
  },
  {
    question: 'Which GDS networks and travel suppliers do you connect?',
    answer:
      'We integrate directly with Amadeus, Sabre, and Travelport alongside modern airline NDC and hotel supplier APIs for flights, stays, and ground transfers.',
  },
  {
    question: 'How long does it take to launch a custom OTA on our domain?',
    answer:
      'A branded OTA storefront with live flight and hotel search, multi-currency checkout, and automated ticketing typically launches in 3 to 5 weeks once supplier credentials are ready.',
  },
  {
    question: 'Can FlyO2 integrate into our existing mid-office workflow?',
    answer:
      'Yes. Our engineering team builds clean API bridges and desk utilities—such as instant Passport-to-GDS (SR DOCS) entry—so agents stay productive inside their daily tools.',
  },
]

export const flyo2SolutionLabels: Record<Flyo2SolutionId, string> = {
  'custom-ota': 'Custom OTA Website',
  'gds-incentives': 'Amadeus & Sabre Incentive Contracts',
  'gds-workflow': 'GDS & Agency Workflow Integration',
  'iata-easypay': 'Pre-Paid IATA (EasyPay) Setup',
  other: 'General Advisory',
}
