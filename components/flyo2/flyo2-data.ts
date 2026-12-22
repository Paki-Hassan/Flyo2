export type Flyo2Locale = 'en' | 'ar'

export type Flyo2SolutionId =
  | 'custom-ota'
  | 'digital-marketing'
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

export interface Flyo2ContentBundle {
  nav: Array<{ href: string; label: string }>
  requestBriefing: string
  openMenuLabel: string
  closeMenuLabel: string
  hero: {
    eyebrow: string
    headline: string
    lead: string
    primaryCta: string
    secondaryCta: string
  }
  metrics: Array<{ value: string; label: string; detail: string }>
  thesis: {
    eyebrow: string
    aside: string
    headline: string
    pillars: Array<{ index: string; title: string; detail: string }>
  }
  systems: {
    eyebrow: string
    heading: string
    filterAriaLabel: string
    filterOptions: Array<{ id: 'all' | Flyo2SolutionId; label: string }>
    viewAllLabel: string
    yieldTitle: string
    yieldTag: string
    ecosystemLabel: string
    ecosystem: string[]
  }
  solutions: Flyo2Solution[]
  architecture: {
    eyebrow: string
    heading: string
    lead: string
    tabsAriaLabel: string
    layerWord: string
    legacyLabel: string
    executionLabel: string
    copyLabel: string
    copiedLabel: string
    deployLabel: string
    layers: Flyo2BlueprintLayer[]
  }
  faq: {
    eyebrow: string
    heading: string
    lead: string
    items: Array<{ question: string; answer: string }>
  }
  contact: {
    eyebrow: string
    heading: string
    lead: string
    regionNote: string
    solutionLabels: Record<Flyo2SolutionId, string>
    labels: {
      name: string
      company: string
      email: string
      phone: string
      solution: string
      message: string
    }
    placeholders: {
      name: string
      company: string
      email: string
      phone: string
      message: string
    }
    errors: {
      name: string
      company: string
      email: string
      phone: string
      fallback: string
    }
    submitIdle: string
    submitBusy: string
    receiptTitle: string
    receiptThanks: (name: string, company: string, solutionLabel: string) => string
    receiptRefPrefix: string
    receiptEmailCta: string
    receiptResetCta: string
    inquiryPrefix: string
    layerPrefix: string
  }
  footer: {
    description: string
    platformHeading: string
    contactHeading: string
    requestBriefing: string
    backToTop: string
    rights: string
    privacyPolicy: string
  }
}

export const flyo2Metrics = [
  { value: '03', label: 'Global GDS Cores', detail: 'Amadeus, Sabre & Travelport' },
  { value: '7–12w', label: 'EasyPay Activation', detail: 'Guided IATA portal verification' },
  { value: '3–5w', label: 'Domain Deployment', detail: 'Custom OTA to live ticketing' },
  { value: '24/7', label: 'Advisory Coverage', detail: 'English & Arabic desk' },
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
      'DOMAIN     agency-portal.com - TLS 1.3',
      'INVENTORY  Amadeus / Sabre / Travelport / Direct APIs',
      'CURRENCY   SAR / USD / AED / EUR real-time conversion',
      'CHECKOUT   Mada / Visa / Mastercard / Apple Pay',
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
      { label: 'GDS scope', value: 'Amadeus / Sabre' },
      { label: 'Review cycle', value: 'Quarterly' },
      { label: 'Objective', value: 'Protected segment yield' },
    ],
  },
  {
    id: 'bridge',
    solutionId: 'gds-workflow',
    index: '03',
    layer: 'GDS Neural Bridge',
    headline:
      'Convert passport, GCC National ID, and Iqama ID images into formatted GDS entries and visual itineraries',
    legacy: 'Agents manually transcribing passport, GCC ID, and Iqama fields line-by-line into terminal screens',
    flyo2:
      'GDS Pro converts passport, GCC National ID, and Iqama ID scans and flight text locally into Amadeus/Sabre SR DOCS entries and shareable visual itinerary cards',
    protocolTitle: 'GDS Pro - Formatted Entry & Card Pipeline',
    protocolLines: [
      'CAPTURE    Passport, GCC National ID, or Iqama ID & segment text parsed locally',
      'AMADEUS    SR DOCS YY HK1-P-SAU-XXXXXXXXX-SAU-DDMMMYY-M-DDMMMYY/P1',
      'SABRE      3DOCS/P/SAU/XXXXXXXXX/SAU/DDMMMYY/M/DDMMMYY/SURNAME/NAME-1.1',
      'ITINERARY  Shareable agency-branded visual itinerary card export',
    ],
    metrics: [
      { label: 'Rollout time', value: '1–2 weeks' },
      { label: 'Protocols', value: 'REST / XML / SOAP' },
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
      { label: 'Inventory', value: 'GDS / NDC / Supplier APIs' },
      { label: 'Payments', value: 'Mada / Visa / Apple Pay' },
      { label: 'Currencies', value: 'SAR / USD / AED / EUR' },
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
      { label: 'Covered networks', value: 'Amadeus / Sabre' },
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
    summary: 'GDS Pro passport, GCC ID & Iqama scanning, visual itinerary cards, and API bridges.',
    description:
      'Power daily agency desks with GDS Pro—converting passport, GCC National ID, and Iqama ID images plus flight segment text into formatted GDS booking entries and shareable visual itinerary cards.',
    specs: [
      { label: 'Desk tool', value: 'GDS Pro - SR DOCS & Cards' },
      { label: 'Interfaces', value: 'REST / XML / SOAP' },
      { label: 'Rollout', value: '1–2 weeks' },
    ],
    deliverables: [
      'GDS Pro local conversion of passport, GCC National ID, and Iqama ID scans into formatted GDS entries',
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
      'Yes. Through GDS Pro and custom REST/XML bridges, agents convert passport, GCC National ID, and Iqama ID images plus segment text into formatted GDS booking entries and shareable visual itinerary cards inside their daily tools.',
  },
]

export const flyo2SolutionLabels: Record<Flyo2SolutionId, string> = {
  'custom-ota': 'Custom OTA Website',
  'digital-marketing': 'Digital Marketing',
  'gds-incentives': 'Amadeus & Sabre Incentive Contracts',
  'gds-workflow': 'GDS & Agency Workflow Integration',
  'iata-easypay': 'Pre-Paid IATA (EasyPay) Setup',
  other: 'General Advisory',
}

const enContent: Flyo2ContentBundle = {
  nav: [
    { href: '#solutions', label: 'Systems' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ],
  requestBriefing: 'Book Consultation',
  openMenuLabel: 'Open menu',
  closeMenuLabel: 'Close menu',
  hero: {
    eyebrow: 'FlyO2.com Powering travel brands',
    headline: 'Smart automation infrastructure built for modern travel solutions.',
    lead: 'Complete OTA, GDS & IATA solutions for travel businesses.',
    primaryCta: 'Explore Travel Systems',
    secondaryCta: 'Book Consultation',
  },
  metrics: flyo2Metrics,
  thesis: {
    eyebrow: 'Infrastructure Thesis',
    aside:
      'Built for travel agencies, consolidators, and corporate desks operating across the Gulf and global BSP markets.',
    headline:
      'Modern travel agencies should never lose margin to manual terminal entry, fragmented storefronts, or locked bank guarantees.',
    pillars: [
      {
        index: '01',
        title: 'Owned Domain Storefronts',
        detail:
          'Direct multi-currency flight, stay, and transfer ticketing running natively under your agency brand.',
      },
      {
        index: '02',
        title: 'Protected GDS Yield',
        detail:
          'Amadeus and Sabre segment contracts structured with clean clawback safeguards and quarterly reviews.',
      },
      {
        index: '03',
        title: 'Pre-Funded BSP Liquidity',
        detail:
          'Guided IATA EasyPay onboarding that unlocks daily BSP ticketing without freezing working capital.',
      },
    ],
  },
  systems: {
    eyebrow: 'Core Systems',
    heading: 'Four commercial and technical pillars built to scale volume',
    filterAriaLabel: 'Filter travel systems',
    filterOptions: [
      { id: 'all', label: 'All Systems' },
      { id: 'custom-ota', label: 'OTA Platform' },
      { id: 'gds-incentives', label: 'GDS Commercials' },
      { id: 'gds-workflow', label: 'Automation & APIs' },
      { id: 'iata-easypay', label: 'IATA EasyPay' },
    ],
    viewAllLabel: 'View all 4 systems',
    yieldTitle: 'Segment Yield Progression',
    yieldTag: 'Tiered Rebate Curve',
    ecosystemLabel: 'Connected networks & rails',
    ecosystem: flyo2Ecosystem,
  },
  solutions: flyo2Solutions,
  architecture: {
    eyebrow: 'System Architecture',
    heading: 'Inspect the operating layer beneath every booking',
    lead: 'Select a stack layer to compare legacy agency friction against FlyO2 execution and review the underlying protocol specifications.',
    tabsAriaLabel: 'Architecture layers',
    layerWord: 'Layer',
    legacyLabel: 'Legacy bottleneck',
    executionLabel: 'FlyO2 execution',
    copyLabel: 'Copy spec',
    copiedLabel: 'Copied',
    deployLabel: 'Deploy this layer',
    layers: flyo2BlueprintLayers,
  },
  faq: {
    eyebrow: 'Common questions',
    heading: 'Answers before you commit',
    lead: 'Direct details on launch windows, GDS compatibility, EasyPay funding, and desk integration.',
    items: flyo2Faqs,
  },
  contact: {
    eyebrow: 'Consultation & onboarding',
    heading: 'Initiate a scoped briefing for your agency',
    lead: 'Share your GDS provider, target domain launch date, or EasyPay requirements. Our Riyadh advisory desk replies within one business day.',
    regionNote: 'Offices: KSA & UAE - Global Travel Agencies',
    solutionLabels: flyo2SolutionLabels,
    labels: {
      name: 'Full name',
      company: 'Agency or company',
      email: 'Work email',
      phone: 'Phone number',
      solution: 'Solution focus',
      message: 'Project brief or monthly volume',
    },
    placeholders: {
      name: 'Tariq Al-Mansoor',
      company: 'Horizon Travel Group',
      email: 'you@agency.com',
      phone: '+966 5X XXX XXXX',
      message:
        'Share your current GDS provider, target launch date, or questions about IATA EasyPay.',
    },
    errors: {
      name: 'Please enter your full name.',
      company: 'Please enter your agency or company name.',
      email: 'Please enter a valid work email address.',
      phone: 'Please enter a valid phone number.',
      fallback: 'Could not submit your request. Please try again.',
    },
    submitIdle: 'Request Discovery Call',
    submitBusy: 'Submitting briefing…',
    receiptTitle: 'Briefing request received',
    receiptThanks: (name, company, solutionLabel) =>
      `Thank you, ${name}. Your inquiry for ${company} regarding ${solutionLabel} has been logged.`,
    receiptRefPrefix: 'Reference:',
    receiptEmailCta: 'Email Support@flyO2.com',
    receiptResetCta: 'Submit another request',
    inquiryPrefix: 'Inquiry',
    layerPrefix: 'Architecture inquiry',
  },
  footer: {
    description:
      'Aviation commerce infrastructure, GDS commercial advisory, and IATA EasyPay onboarding at flyo2.com.',
    platformHeading: 'Platform',
    contactHeading: 'Contact',
    requestBriefing: 'Book Consultation',
    backToTop: 'Back to top',
    rights: 'All rights reserved.',
    privacyPolicy: 'Privacy Policy',
  },
}

const arContent: Flyo2ContentBundle = {
  nav: [
    { href: '#solutions', label: 'الأنظمة' },
    { href: '#architecture', label: 'البنية التقنية' },
    { href: '#faq', label: 'الأسئلة الشائعة' },
    { href: '#contact', label: 'تواصل معنا' },
  ],
  requestBriefing: 'احجز استشارة',
  openMenuLabel: 'فتح القائمة',
  closeMenuLabel: 'إغلاق القائمة',
  hero: {
    eyebrow: 'FlyO2.com - تمكين علامات السفر التجارية',
    headline: 'بنية أتمتة ذكية مصممة لحلول السفر الحديثة.',
    lead: 'حلول OTA و GDS و IATA متكاملة لشركات ووكالات السفر.',
    primaryCta: 'استكشف أنظمة السفر',
    secondaryCta: 'احجز استشارة',
  },
  metrics: [
    { value: '03', label: 'أنظمة GDS عالمية', detail: 'أماديوس وسيبر وترافلبورت' },
    { value: '7–12w', label: 'تفعيل IATA EasyPay', detail: 'توثيق موجه عبر بوابة أياتا' },
    { value: '3–5w', label: 'إطلاق موقع OTA', detail: 'من التصميم إلى الإصدار المباشر' },
    { value: '24/7', label: 'تغطية استشارية', detail: 'فريق عربي وإنجليزي' },
  ],
  thesis: {
    eyebrow: 'الرؤية التقنية',
    aside:
      'مصممة خصيصاً لوكالات السفر ومجمّعي الرحلات ومكاتب الشركات في الخليج وأسواق BSP العالمية.',
    headline:
      'لا ينبغي لوكالات السفر الحديثة أن تخسر هوامشها بسبب الإدخال اليدوي أو تشتت المنصات أو تجميد السيولة في الضمانات البنكية.',
    pillars: [
      {
        index: '01',
        title: 'منصات حجز بنطاقك الخاص',
        detail:
          'إصدار مباشر لتذاكر الطيران والفنادق والنقل بعملات متعددة وتجربة عربية وإنجليزية متكاملة.',
      },
      {
        index: '02',
        title: 'حماية عوائد أنظمة GDS',
        detail:
          'هيكلة عقود حوافز أماديوس وسيبر مع مراجعة بنود الاسترداد ومراقبة الشرائح ربع السنوية.',
      },
      {
        index: '03',
        title: 'سيولة BSP مسبقة الدفع',
        detail:
          'تأهيل متكامل لحساب IATA EasyPay يتيح الإصدار اليومي للتذاكر دون حجز رأس المال.',
      },
    ],
  },
  systems: {
    eyebrow: 'الأنظمة الأساسية',
    heading: 'أربع ركائز تجارية وتقنية لمضاعفة حجم مبيعات وكالتك',
    filterAriaLabel: 'تصفية أنظمة السفر',
    filterOptions: [
      { id: 'all', label: 'جميع الأنظمة' },
      { id: 'custom-ota', label: 'منصات OTA' },
      { id: 'gds-incentives', label: 'عقود GDS' },
      { id: 'gds-workflow', label: 'الأتمتة والربط' },
      { id: 'iata-easypay', label: 'أياتا إيزي باي' },
    ],
    viewAllLabel: 'عرض الأنظمة الأربعة',
    yieldTitle: 'تدرج عوائد المقاطع',
    yieldTag: 'منحنى الشرائح والحوافز',
    ecosystemLabel: 'الشبكات ومسارات الربط المعتمدة',
    ecosystem: ['أماديوس', 'سيبر', 'ترافلبورت', 'IATA EasyPay', 'مدى و Apple Pay'],
  },
  solutions: [
    {
      id: 'custom-ota',
      index: '01',
      category: 'منصة OTA',
      timeline: 'إطلاق خلال 3–5 أسابيع',
      title: 'تطوير مواقع الحجز الإلكترونية (OTA)',
      summary: 'محرك حجز متكامل مصمم حول علامتك التجارية ونطاقك الخاص.',
      description:
        'إطلاق بوابة سفر فائقة السرعة بهوية وكالتك، تجمع مخزون الطيران والفنادق والنقل المباشر مع بوابات دفع متعددة العملات وإصدار تذاكر آلي.',
      specs: [
        { label: 'المخزون', value: 'GDS / NDC / Supplier APIs' },
        { label: 'المدفوعات', value: 'مدى / فيزا / Apple Pay' },
        { label: 'العملات', value: 'SAR / USD / AED / EUR' },
      ],
      deliverables: [
        'متجر حجز متجاوب مستضاف بالكامل على نطاق وكالتك الرسمي',
        'ربط حي مع أنظمة GDS ومزودي الفنادق والنقل البري',
        'تجربة دفع بعملات متعددة وواجهات عربية (RTL) وإنجليزية متكاملة',
      ],
      cta: 'طلب عرض منصة OTA',
    },
    {
      id: 'gds-incentives',
      index: '02',
      category: 'عقود GDS التجارية',
      timeline: 'اتفاقيات سنوية وشرائح إنتاجية',
      title: 'عقود حوافز أماديوس وسيبر',
      summary: 'هيكلة عمولات المقاطع وحوكمة شرائح الإنتاجية.',
      description:
        'تصميم والتفاوض على اتفاقيات حوافز تنافسية مع شرائح إنتاجية واقعية، ومراجعة مسبقة لبنود الاسترداد، وتقارير أداء ربع سنوية دقيقة.',
      specs: [
        { label: 'الشبكات المشمولة', value: 'Amadeus / Sabre' },
        { label: 'دورية المراجعة', value: 'شرائح ربع سنوية' },
        { label: 'التركيز الأساسي', value: 'عائد المقاطع' },
      ],
      deliverables: [
        'تدقيق حجم المقاطع التاريخي ومقارنة أسعار السوق المعيارية',
        'التفاوض على عقود أماديوس وسيبر وحماية البنود التعاقدية',
        'متابعة ربع سنوية للإنتاجية لضمان عدم خسارة شرائح الحوافز',
      ],
      cta: 'مناقشة شروط العقود',
    },
    {
      id: 'gds-workflow',
      index: '03',
      category: 'الأتمتة والربط البرمجي',
      timeline: 'تشغيل خلال 1–2 أسبوع',
      title: 'تكامل GDS وأتمتة مسار عمل الوكالة',
      summary: 'إضافة GDS Pro لتحويل الجوازات والهوية الخليجية والإقامة وبطاقات خط السير وجسور API.',
      description:
        'عزّز إنتاجية موظفي الحجز عبر GDS Pro التي تحوّل صور جوازات السفر والهوية الوطنية الخليجية وبطاقة الإقامة ونصوص مقاطع الطيران محلياً إلى أوامر GDS جاهزة وبطاقات خط سير مرئية قابلة للمشاركة.',
      specs: [
        { label: 'أداة المكتب', value: 'GDS Pro - SR DOCS & Cards' },
        { label: 'الواجهات البرمجية', value: 'REST / XML / SOAP' },
        { label: 'مدة التشغيل', value: '1–2 أسبوع' },
      ],
      deliverables: [
        'تحويل محلي فوري عبر GDS Pro لصور الجوازات والهوية الوطنية الخليجية والإقامة إلى أوامر GDS منسقة',
        'تصدير فوري لبطاقات خط سير مرئية تحمل هوية وكالتك للمشاركة مع المسافرين',
        'بناء طبقات ربط REST و XML مخصصة لأنظمة المحاسبة وإدارة المكاتب',
      ],
      cta: 'استكشاف حلول الربط',
    },
    {
      id: 'iata-easypay',
      index: '04',
      category: 'تسوية أياتا BSP',
      timeline: 'تأسيس موجه لحساب BSP',
      title: 'تفعيل نظام أياتا مسبق الدفع (EasyPay)',
      summary: 'إصدار تذاكر بنظام الدفع المسبق دون ضمانات بنكية ثقيلة.',
      description:
        'إتمام التسجيل والإعداد الكامل لحسابات IATA EasyPay، بما يمكّن الوكالات المعتمدة من إصدار تذاكر BSP من محفظة مموّلة مسبقاً بدلاً من تجميد رأس المال.',
      specs: [
        { label: 'نموذج التشغيل', value: 'محفظة دفع مسبق مرنة' },
        { label: 'مدة التوثيق', value: '7–12 أسبوعاً' },
        { label: 'آلية التسوية', value: 'محفظة IATA BSP' },
      ],
      deliverables: [
        'فحص الأهلية وإعداد ملفات التقديم على بوابة أياتا خطوة بخطوة',
        'تهيئة مسار شحن المحفظة وضوابط سقف الإصدار اليومي',
        'مواءمة تقارير التسوية المالية لـ BSP مع فريق المحاسبة بالوكالة',
      ],
      cta: 'بدء تفعيل EasyPay',
    },
  ],
  architecture: {
    eyebrow: 'البنية التقنية للنظام',
    heading: 'استكشف طبقة التشغيل خلف كل عملية حجز',
    lead: 'اختر طبقة من المنظومة لمقارنة تحديات العمل التقليدي مع تنفيذ FlyO2 واستعراض المواصفات التقنية.',
    tabsAriaLabel: 'طبقات البنية التقنية',
    layerWord: 'الطبقة',
    legacyLabel: 'التحدي التقليدي',
    executionLabel: 'تنفيذ FlyO2',
    copyLabel: 'نسخ المواصفات',
    copiedLabel: 'تم النسخ',
    deployLabel: 'تفعيل هذه الطبقة',
    layers: [
      {
        id: 'storefront',
        solutionId: 'custom-ota',
        index: '01',
        layer: 'محرك الحجز',
        headline: 'موقع OTA متعدد العملات يعمل أصلياً على نطاق وكالتك',
        legacy: 'مواقع تعريفية ثابتة وتعدد شاشات الموردين وعروض أسعار يدوية عبر البريد',
        flyo2: 'بوابة موحدة للطيران والفنادق والنقل مع الدفع عبر مدى وفيزا و Apple Pay',
        protocolTitle: 'Unified Commerce Dispatch',
        protocolLines: [
          'DOMAIN     agency-portal.com - TLS 1.3',
          'INVENTORY  Amadeus / Sabre / Travelport / Direct APIs',
          'CURRENCY   SAR / USD / AED / EUR real-time conversion',
          'CHECKOUT   Mada / Visa / Mastercard / Apple Pay',
        ],
        metrics: [
          { label: 'مدة الإطلاق', value: '3–5 أسابيع' },
          { label: 'اللغات', value: 'عربي (RTL) / EN' },
          { label: 'الملكية', value: 'نطاق الوكالة 100%' },
        ],
      },
      {
        id: 'yield',
        solutionId: 'gds-incentives',
        index: '02',
        layer: 'ذكاء العوائد',
        headline: 'هيكلة حوافز مقاطع GDS استناداً إلى حجم الحجوزات الفعلي',
        legacy: 'اتفاقيات GDS تقليدية بشرائح غير مراقبة ومخاطر بنود الاسترداد',
        flyo2: 'عقود حوافز أماديوس وسيبر مفاوض عليها بدقة مع تدقيق ربع سنوي',
        protocolTitle: 'Commercial Tier Architecture',
        protocolLines: [
          'NETWORKS   Amadeus & Sabre commercial schedules',
          'AUDIT      Historical segment yield & carrier mix baseline',
          'PROTECTION Upfront clawback & shortfall clause review',
          'CADENCE    Quarterly volume forecasting & payout checks',
        ],
        metrics: [
          { label: 'نطاق الشبكات', value: 'Amadeus / Sabre' },
          { label: 'دورية المراجعة', value: 'ربع سنوية' },
          { label: 'الهدف التجاري', value: 'حماية عائد المقاطع' },
        ],
      },
      {
        id: 'bridge',
        solutionId: 'gds-workflow',
        index: '03',
        layer: 'جسر GDS الذكي',
        headline: 'تحويل صور الجوازات والهوية الخليجية والإقامة إلى أوامر GDS وبطاقات خط سير مرئية',
        legacy: 'نسخ بيانات الجواز أو الهوية الوطنية أو الإقامة يدوياً سطراً بسطر داخل شاشات أنظمة التوزيع',
        flyo2:
          'تعالج GDS Pro صور الجوازات والهوية الوطنية الخليجية والإقامة ونصوص الرحلات محلياً لإخراج أوامر أماديوس وسيبر وبطاقات خط سير قابلة للمشاركة',
        protocolTitle: 'GDS Pro - Formatted Entry & Card Pipeline',
        protocolLines: [
          'CAPTURE    Passport, GCC National ID, or Iqama ID & segment text parsed locally',
          'AMADEUS    SR DOCS YY HK1-P-SAU-XXXXXXXXX-SAU-DDMMMYY-M-DDMMMYY/P1',
          'SABRE      3DOCS/P/SAU/XXXXXXXXX/SAU/DDMMMYY/M/DDMMMYY/SURNAME/NAME-1.1',
          'ITINERARY  Shareable agency-branded visual itinerary card export',
        ],
        metrics: [
          { label: 'مدة التشغيل', value: '1–2 أسبوع' },
          { label: 'البروتوكولات', value: 'REST / XML / SOAP' },
          { label: 'أخطاء الإدخال', value: 'صفر أخطاء نسخ' },
        ],
      },
      {
        id: 'liquidity',
        solutionId: 'iata-easypay',
        index: '04',
        layer: 'سيولة BSP',
        headline: 'إصدار فوري لتذاكر IATA BSP دون تجميد رأس المال في ضمانات بنكية',
        legacy: 'رأس مال عامل مجمّد لعدة أشهر داخل ضمانات وخطابات اعتماد بنكية',
        flyo2: 'تسوية أياتا إيزي باي مسبقة الدفع مع ضوابط إصدار يومية مرنة',
        protocolTitle: 'Pre-Paid EasyPay Settlement Rail',
        protocolLines: [
          'MODEL      Pay-as-you-go pre-funded IATA BSP account',
          'COLLATERAL No heavy bank guarantee lockup required',
          'CONTROLS   Daily issuance caps & finance reconciliation feed',
          'STATUS     Immediate BSP ticketing upon wallet funding',
        ],
        metrics: [
          { label: 'مدة التوثيق', value: '7–12 أسبوع' },
          { label: 'التسوية', value: 'IATA BSP Wallet' },
          { label: 'أثر السيولة', value: 'دون تجميد ضمان' },
        ],
      },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    heading: 'إجابات واضحة قبل البدء',
    lead: 'تفاصيل مباشرة حول مدد الإطلاق، توافق أنظمة GDS، تمويل EasyPay، والتكامل مع مكتب السفر.',
    items: [
      {
        question: 'هل نحتاج إلى ضمان بنكي كبير لتفعيل نظام IATA EasyPay؟',
        answer:
          'لا. يعتمد نظام أياتا إيزي باي على محفظة مسبقة الدفع، مما يمكّن الوكالات المعتمدة من إصدار تذاكر BSP فوراً دون تجميد سيولة ضخمة في الضمانات البنكية.',
      },
      {
        question: 'ما هي شبكات التوزيع والمزودون الذين تقومون بالربط معهم؟',
        answer:
          'نربط مباشرة مع أنظمة Amadeus و Sabre و Travelport إلى جانب واجهات NDC الحديثة وواجهات مزودي الفنادق والنقل البري.',
      },
      {
        question: 'كم يستغرق إطلاق موقع OTA مخصص على نطاق وكالتنا؟',
        answer:
          'عادةً ما يتم إطلاق بوابة الحجز بهوية وكالتك مع البحث الحي والعملات المتعددة والإصدار الآلي خلال 3 إلى 5 أسابيع بعد جاهزية بيانات الربط.',
      },
      {
        question: 'هل يمكن دمج حلول FlyO2 ضمن مسار عمل موظفينا الحالي؟',
        answer:
          'نعم. من خلال GDS Pro وجسور REST/XML، يحوّل الموظفون صور جوازات السفر والهوية الوطنية الخليجية والإقامة ونصوص الرحلات إلى أوامر GDS منسقة وبطاقات خط سير مرئية بضغطة زر داخل أدواتهم اليومية.',
      },
    ],
  },
  contact: {
    eyebrow: 'الاستشارات والتفعيل',
    heading: 'احجز جلسة تقنية وتجارية مخصصة لوكالتك',
    lead: 'شاركنا مزود الـ GDS الحالي أو موعد الإطلاق المستهدف أو متطلبات EasyPay. يرد فريقنا الاستشاري في الرياض خلال يوم عمل واحد.',
    regionNote: 'مكاتبنا: السعودية والإمارات - خدمة وكالات السفر العالمية',
    solutionLabels: {
      'custom-ota': 'تطوير موقع حجز مخصص (OTA)',
      'digital-marketing': 'التسويق الرقمي لوكالات السفر',
      'gds-incentives': 'عقود حوافز أماديوس وسيبر',
      'gds-workflow': 'تكامل GDS وأتمتة مسار عمل الوكالة',
      'iata-easypay': 'تفعيل نظام أياتا مسبق الدفع (EasyPay)',
      other: 'استشارة عامة',
    },
    labels: {
      name: 'الاسم الكامل',
      company: 'اسم الوكالة أو الشركة',
      email: 'البريد الإلكتروني للعمل',
      phone: 'رقم الهاتف',
      solution: 'الحل المطلوب',
      message: 'نبذة عن المشروع أو حجم المبيعات الشهري',
    },
    placeholders: {
      name: 'طارق المنصور',
      company: 'مجموعة أفق للسفر والسياحة',
      email: 'you@agency.com',
      phone: '+966 5X XXX XXXX',
      message:
        'أخبرنا عن مزود GDS الحالي، أو موعد الإطلاق المتوقع، أو استفسارك حول IATA EasyPay.',
    },
    errors: {
      name: 'يرجى إدخال اسمك الكامل.',
      company: 'يرجى إدخال اسم الوكالة أو الشركة.',
      email: 'يرجى إدخال بريد إلكتروني صحيح للعمل.',
      phone: 'يرجى إدخال رقم هاتف صحيح.',
      fallback: 'تعذر إرسال طلبك. يرجى المحاولة مرة أخرى.',
    },
    submitIdle: 'طلب مكالمة استشارية',
    submitBusy: 'جارٍ إرسال الطلب…',
    receiptTitle: 'تم استلام طلب الاستشارة',
    receiptThanks: (name, company, solutionLabel) =>
      `شكراً لك، ${name}. تم تسجيل طلبك الخاص بـ ${company} حول ${solutionLabel}.`,
    receiptRefPrefix: 'الرقم المرجعي:',
    receiptEmailCta: 'مراسلة Support@flyO2.com',
    receiptResetCta: 'إرسال طلب آخر',
    inquiryPrefix: 'استفسار',
    layerPrefix: 'استفسار معماري',
  },
  footer: {
    description:
      'بنية تحتية لتجارة الطيران، واستشارات عقود GDS، وتأهيل نظام أياتا إيزي باي عبر flyo2.com.',
    platformHeading: 'المنصة',
    contactHeading: 'التواصل',
    requestBriefing: 'احجز استشارة',
    backToTop: 'العودة للأعلى',
    rights: 'جميع الحقوق محفوظة.',
    privacyPolicy: 'سياسة الخصوصية',
  },
}

export function getFlyo2Content(locale: Flyo2Locale): Flyo2ContentBundle {
  return locale === 'ar' ? arContent : enContent
}
