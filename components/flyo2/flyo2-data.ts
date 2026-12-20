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

export interface Flyo2BlueprintLayer {
  id: string
  solutionId: Flyo2SolutionId
  index: string
  layer: string
  headline: string
  legacy: string
  flyo2: string
  protocolTitle: string
  protocolLines: string[]
  metrics: Array<{ label: string; value: string }>
}

export const flyo2Metrics = [
  { value: '03', label: 'Global GDS Cores', detail: 'Amadeus, Sabre & Travelport' },
  { value: '7–12w', label: 'EasyPay Activation', detail: 'Guided IATA portal verification' },
  { value: '3–5w', label: 'Domain Deployment', detail: 'Custom OTA to live ticketing' },
  { value: '24/7', label: 'Advisory Coverage', detail: 'English & Arabic desk · Riyadh' },
]

export const flyo2Ecosystem = [
  'Amadeus',
  'Sabre',
  'Travelport',
  'IATA EasyPay',
  'Mada & Apple Pay',
]

export const flyo2BlueprintLayers: Flyo2BlueprintLayer[] = [
  {
    id: 'storefront',
    solutionId: 'custom-ota',
    index: '01',
    layer: 'Storefront Engine',
    headline: 'Custom multi-currency OTA running natively on your domain',
    legacy: 'Static brochure sites, fragmented supplier logins, and manual email quotations',
    flyo2: 'Unified air, stay, and ground booking storefront with Mada, Visa, and Apple Pay checkout',
    protocolTitle: 'Unified Commerce Dispatch',
    protocolLines: [
      'DOMAIN     agency-portal.com · TLS 1.3',
      'INVENTORY  Amadeus · Sabre · Travelport · Direct APIs',
      'CURRENCY   SAR / USD / AED / EUR real-time conversion',
      'CHECKOUT   Mada · Visa · Mastercard · Apple Pay',
    ],
    metrics: [
      { label: 'Launch window', value: '3–5 weeks' },
      { label: 'Languages', value: 'EN / AR (RTL)' },
      { label: 'Ownership', value: '100% branded domain' },
    ],
  },
  {
    id: 'yield',
    solutionId: 'gds-incentives',
    index: '02',
    layer: 'Yield Intelligence',
    headline: 'Structured GDS segment rebates built around real booking volume',
    legacy: 'Default GDS agreements with unmonitored productivity tiers and clawback exposure',
    flyo2: 'Negotiated Amadeus & Sabre incentive contracts backed by quarterly tier audits',
    protocolTitle: 'Commercial Tier Architecture',
    protocolLines: [
      'NETWORKS   Amadeus & Sabre commercial schedules',
      'AUDIT      Historical segment yield & carrier mix baseline',
      'PROTECTION Upfront clawback & shortfall clause review',
      'CADENCE    Quarterly volume forecasting & payout checks',
    ],
    metrics: [
      { label: 'GDS scope', value: 'Amadeus · Sabre' },
      { label: 'Review cycle', value: 'Quarterly' },
      { label: 'Objective', value: 'Protected segment yield' },
    ],
  },
  {
    id: 'bridge',
    solutionId: 'gds-workflow',
    index: '03',
    layer: 'GDS Neural Bridge',
    headline: 'Convert passport images and segment text into formatted GDS entries and visual itineraries',
    legacy: 'Agents manually transcribing passport fields line-by-line into terminal screens',
    flyo2: 'GDS Pro converts passport scans and flight text locally into Amadeus/Sabre SR DOCS entries and shareable visual itinerary cards',
    protocolTitle: 'GDS Pro · Formatted Entry & Card Pipeline',
    protocolLines: [
      'CAPTURE    Optical passport image & flight segment text parsed locally',
      'AMADEUS    SR DOCS YY HK1-P-SAU-XXXXXXXXX-SAU-DDMMMYY-M-DDMMMYY/P1',
      'SABRE      3DOCS/P/SAU/XXXXXXXXX/SAU/DDMMMYY/M/DDMMMYY/SURNAME/NAME-1.1',
      'ITINERARY  Shareable agency-branded visual itinerary card export',
    ],
    metrics: [
      { label: 'Rollout time', value: '1–2 weeks' },
      { label: 'Protocols', value: 'REST · XML · SOAP' },
      { label: 'Keying errors', value: 'Eliminated at scan' },
    ],
  },
  {
    id: 'liquidity',
    solutionId: 'iata-easypay',
    index: '04',
    layer: 'BSP Liquidity',
    headline: 'Instant IATA BSP ticketing without locking capital in bank guarantees',
    legacy: 'Working capital immobilized inside multi-month bank guarantee collateral',
    flyo2: 'Pre-funded IATA EasyPay pay-as-you-go settlement with rapid daily controls',
    protocolTitle: 'Pre-Paid EasyPay Settlement Rail',
    protocolLines: [
      'MODEL      Pay-as-you-go pre-funded IATA BSP account',
      'COLLATERAL No heavy bank guarantee lockup required',
      'CONTROLS   Daily issuance caps & finance reconciliation feed',
      'STATUS     Immediate BSP ticketing upon wallet funding',
    ],
    metrics: [
      { label: 'Verification', value: '7–12 weeks' },
      { label: 'Settlement', value: 'IATA BSP Wallet' },
      { label: 'Capital drag', value: 'Zero guarantee lock' },
    ],
  },
]

export const flyo2Solutions: Flyo2Solution[] = [
  {
    id: 'custom-ota',
    index: '01',
    category: 'OTA Platform',
    timeline: 'Launch in 3–5 weeks',
    title: 'Custom OTA Websites',
    summary: 'Flagship booking engine tailored to your agency domain.',
    description:
      'Deploy a high-speed online travel portal engineered around your brand—unifying live flight, hotel, and transfer inventory with multi-currency checkout and automated ticketing.',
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
    summary: 'Structured segment rebates and productivity tier governance.',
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
    summary: 'GDS Pro passport-to-GDS conversion, visual itinerary cards, and API bridges.',
    description:
      'Power daily agency desks with GDS Pro—converting passport images and flight segment text into formatted GDS booking entries and shareable visual itinerary cards—paired with clean REST and XML API bridges.',
    specs: [
      { label: 'Desk tool', value: 'GDS Pro · SR DOCS & Cards' },
      { label: 'Interfaces', value: 'REST · XML · SOAP' },
      { label: 'Rollout', value: '1–2 weeks' },
    ],
    deliverables: [
      'GDS Pro local conversion of passport scans and flight text into formatted GDS booking entries',
      'Instant export of shareable, agency-branded visual itinerary cards',
      'Custom REST and XML connector layers for existing mid-office systems',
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
      { label: 'Verification', value: '7–12 weeks' },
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
