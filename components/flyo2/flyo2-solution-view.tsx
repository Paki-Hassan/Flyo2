'use client'

import { useEffect, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react'
import otaHeroImg from '@/src/assets/images/gcc_ota_hero_1797839753835.jpg'
import otaPlatformImg from '@/src/assets/images/gcc_ota_platform_ruh_jed.jpg'
import gdsHeroImg from '@/src/assets/images/gds_workflow_flyo2.jpg'
import gdsDeskImg from '@/src/assets/images/gcc_gds_desk_amadeus_ext.jpg'
import gdsIncentiveImg from '@/src/assets/images/gcc_gds_incentives_1797839756864.jpg'
import iataHeroImg from '@/src/assets/images/iata_easypay_obsidian_1797770258396.jpg'
import iataDashboardImg from '@/src/assets/images/gcc_iata_easypay_1797839755676.jpg'
import marketingHeroImg from '@/src/assets/images/gcc_marketing_hero_1797844285304.jpg'
import marketingRoiImg from '@/src/assets/images/gcc_marketing_roi_flyo2.jpg'
import type { Flyo2Locale, Flyo2SolutionId } from './flyo2-data'
import { Flyo2GdsProShowcase } from './flyo2-gds-pro-showcase'
import { Flyo2Header } from './flyo2-header'
import { Flyo2Logo } from './flyo2-logo'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

export type Flyo2HeaderSlug =
  | 'ota-solutions'
  | 'gds-pro'
  | 'iata-setup'
  | 'digital-marketing'

interface SolutionVisual {
  image: StaticImageData
  alt: string
  caption: string
}

interface SolutionBullet {
  label?: string
  text: string
}

interface SolutionSection {
  id: string
  title: string
  body: string[]
  bullets?: Array<string | SolutionBullet>
  note?: { label: string; text: string }
  visual?: SolutionVisual
}

interface SolutionLocaleContent {
  backToHome: string
  eyebrow: string
  title: string
  lead: string
  heroPrimaryCta?: { label: string; href: string; hasChromeLogo?: boolean }
  heroSecondaryCta?: { label: string; href: string }
  heroVisual: SolutionVisual
  tocLabel: string
  specs: Array<{ label: string; value: string; detail?: string; hasChromeLogo?: boolean }>
  sections: SolutionSection[]
  ctaHeading: string
  ctaLead: string
  ctaButton: string
  supportButton: string
}

const solutionPageCopy: Record<
  Flyo2HeaderSlug,
  Record<Flyo2Locale, SolutionLocaleContent>
> = {
  'ota-solutions': {
    en: {
      backToHome: 'Back to Flyo2.com',
      eyebrow: 'FlyO2.com — Custom OTA Platforms',
      title: 'Custom OTA Websites & Booking Engines',
      lead: 'Take your travel agency from walk-in counter operations to a 24/7 global online portal—unifying live flights, hotels, rides, and activities natively on your domain with multi-currency checkout and automated ticketing.',
      heroVisual: {
        image: otaHeroImg,
        alt: 'FlyO2 custom OTA travel platform displaying global flight route connectivity',
        caption: 'Custom-branded OTA storefront & live global fare routing',
      },
      tocLabel: 'On this page',
      specs: [
        { label: 'Launch', value: '3–5 Weeks' },
        { label: 'Inventory', value: 'Flights, Stays, Rides & Activities' },
        { label: 'Currencies', value: 'SAR / USD / AED / EUR' },
        { label: 'Languages', value: 'EN & AR (RTL)' },
      ],
      sections: [
        {
          id: 'storefront',
          title: '01. Branded Storefront Architecture',
          body: [
            'Expand your reach beyond walk-in clients with a high-speed travel portal that runs 100% under your own domain and visual identity—never redirecting travelers to generic third-party templates.',
            'Every search, fare-rule view, traveler form, and checkout screen supports full bilingual English (LTR) and Arabic (RTL) experiences out of the box.',
          ],
          bullets: [
            'Hosted natively on your agency domain with TLS 1.3 security',
            'Mobile-first booking flows for flights, stays, transfers, and experiences',
            'Real-time currency switching across SAR, USD, AED, and EUR',
          ],
        },
        {
          id: 'inventory',
          title: '02. Unified Flight, Stay, Ride & Activity Inventory',
          body: [
            'Connect directly to Amadeus, Sabre, and Travelport alongside modern airline NDC feeds, global hotel inventory, airport transfers, and curated tours—all without managing complex vendor integrations yourself.',
            'Our unified search engine merges published, private, and negotiated agency fares into a single fast results page with configurable profit margins.',
          ],
          visual: {
            image: otaPlatformImg,
            alt: 'Travel agency laptop showing unified flight, rail, and accommodation booking interface',
            caption: 'Unified flight, hotel & ground booking workspace ready for your brand',
          },
          bullets: [
            'Multi-GDS & NDC flight search with ancillary merchandising support',
            'Global hotel accommodation with automated room mapping and instant vouchers',
            'Integrated airport rides, transfers, and local activities in one checkout',
          ],
        },
        {
          id: 'payments-ticketing',
          title: '03. Regional Payments, Mid-Office & Automated Ticketing',
          body: [
            'Accept Mada, Visa, Mastercard, and Apple Pay with built-in fraud screening and instant payment confirmation.',
            'Once payment clears, automated ticketing rules issue e-tickets, deliver branded itinerary receipts, and sync booking records straight to your counter team’s mid-office dashboard.',
          ],
          bullets: [
            'Dynamic markup and commission rules by route, cabin, or customer segment',
            'Optional B2B sub-agent & corporate portals with wallet and credit controls',
            'Automated e-ticketing, voucher delivery, and accounting export reports',
          ],
        },
        {
          id: 'rollout',
          title: '04. Deployment Roadmap & Deliverables',
          body: [
            'Most traditional agencies go live in 3 to 5 weeks—moving smoothly from credential setup through certification, end-to-end testing, and production launch.',
          ],
          bullets: [
            'Custom domain branding, UI configuration, and bilingual EN/AR setup',
            'Full API sandbox certification and live production cutover',
            'Admin markup controls, B2B agent tools, and counter-staff training',
          ],
        },
      ],
      ctaHeading: 'Ready to launch your custom OTA website?',
      ctaLead:
        'Share your target domain, preferred GDS credentials, and launch timeline to start your OTA deployment.',
      ctaButton: 'Request OTA Consultation',
      supportButton: 'Email Support@flyO2.com',
    },
    ar: {
      backToHome: 'العودة إلى Flyo2.com',
      eyebrow: 'FlyO2.com — منصات الحجز الإلكترونية',
      title: 'تطوير مواقع الحجز الإلكترونية (OTA) ومحركات الطيران',
      lead: 'انقل وكالة سفرك من عمليات المكتب التقليدية إلى بوابة حجز عالمية تعمل على مدار الساعة—تجمع الطيران والفنادق والمواصلات والأنشطة مباشرة على نطاقك مع دفع متعدد العملات وإصدار تذاكر آلي.',
      heroVisual: {
        image: otaHeroImg,
        alt: 'منصة OTA المخصصة من FlyO2 تعرض شبكة ربط الرحلات العالمية',
        caption: 'واجهة حجز مخصصة بهوية وكالتك مع ربط حي لخطوط الطيران العالمية',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'الإطلاق', value: '3–5 أسابيع' },
        { label: 'المخزون', value: 'طيران وفنادق ومواصلات وأنشطة' },
        { label: 'العملات', value: 'SAR / USD / AED / EUR' },
        { label: 'اللغات', value: 'عربي و EN (RTL)' },
      ],
      sections: [
        {
          id: 'storefront',
          title: '01. واجهة حجز بهوية وكالتك الكاملة',
          body: [
            'وسّع نطاق وصولك خارج عملاء الفرع عبر بوابة سفر فائقة السرعة تعمل بالكامل على نطاقك وهويتك البصرية دون تحويل المسافرين إلى قوالب خارجية تقليدية.',
            'تدعم جميع شاشات البحث وتفاصيل الأسعار وبيانات المسافرين والدفع اللغتين العربية (RTL) والإنجليزية بشكل أصيل.',
          ],
          bullets: [
            'استضافة كاملة على نطاق وكالتك مع تشفير TLS 1.3',
            'تجربة حجز متجاوبة للجوال للطيران والإقامة والمواصلات والأنشطة',
            'تحويل فوري بين عملات SAR و USD و AED و EUR',
          ],
        },
        {
          id: 'inventory',
          title: '02. مخزون موحد للطيران والفنادق والمواصلات والأنشطة',
          body: [
            'ربط مباشر مع أماديوس وسيبر وترافلبورت إلى جانب واجهات NDC للخطوط الجوية ومزودي الفنادق والنقل من المطار والجولات السياحية دون عناء إدارة التكاملات المعقدة.',
            'يوحد محرك البحث الأسعار المنشورة والخاصة وأسعار الوكالة المتفاوض عليها في صفحة نتائج واحدة سريعة مع هوامش ربح مرنة.',
          ],
          visual: {
            image: otaPlatformImg,
            alt: 'واجهة حجز السفر الموحدة للطيران والفنادق والنقل على حاسوب الوكالة',
            caption: 'سلة حجز موحدة للطيران والإقامة والخدمات الأرضية جاهزة لوكالتك',
          },
          bullets: [
            'بحث متعدد عبر GDS و NDC مع دعم الخدمات الإضافية للرحلات',
            'مخزون فنادق عالمي مع مطابقة آلية للغرف وقسائم تأكيد فورية',
            'حجز المواصلات من المطار والنقل والأنشطة المحلية في سلة دفع واحدة',
          ],
        },
        {
          id: 'payments-ticketing',
          title: '03. المدفوعات الإقليمية والمكتب الأوسط وإصدار التذاكر الآلي',
          body: [
            'قبول المدفوعات عبر مدى وفيزا وماستركارد و Apple Pay مع فحص احتيال مدمج وتأكيد فوري للدفع.',
            'بمجرد تأكيد الدفع، تُصدر التذاكر الإلكترونية آلياً وتُرسل إيصالات خط السير بهوية وكالتك وتُزامن الحجوزات مباشرة مع لوحة المكتب الأوسط لفريقك.',
          ],
          bullets: [
            'قواعد ديناميكية لهوامش الربح والعمولات حسب المسار أو الدرجة أو شريحة العميل',
            'بوابات B2B اختيارية للوكلاء الفرعيين والشركات مع إدارة المحفظة والائتمان',
            'إصدار آلي للتذاكر والقسائم وتقارير محاسبية جاهزة للتصدير',
          ],
        },
        {
          id: 'rollout',
          title: '04. خارطة الإطلاق ومخرجات المشروع',
          body: [
            'تنطلق معظم الوكالات التقليدية إلى التشغيل المباشر خلال 3 إلى 5 أسابيع—بانتقال سلس من إعداد بيانات الربط إلى الاعتماد والاختبار الشامل والإطلاق الفعلي.',
          ],
          bullets: [
            'تخصيص النطاق والواجهة والإعداد الثنائي باللغتين العربية والإنجليزية',
            'اختبارات الاعتماد الكاملة في بيئة التجربة ثم التشغيل الحي',
            'أدوات تحكم بالهوامش والوكلاء الفرعيين وتدريب فريق المبيعات والمكتب',
          ],
        },
      ],
      ctaHeading: 'هل أنت مستعد لإطلاق موقع الحجز الخاص بوكالتك؟',
      ctaLead:
        'شاركنا نطاقك المستهدف ومزود GDS الحالي وموعد الإطلاق لبدء تأسيس منصتك.',
      ctaButton: 'طلب استشارة OTA',
      supportButton: 'مراسلة Support@flyO2.com',
    },
  },
  'gds-pro': {
    en: {
      backToHome: 'Back to Flyo2.com',
      eyebrow: 'FlyO2.com — Google Chrome Extension & Desk Automation',
      title: 'GDS Pro — One-Click Passport Automation & ADM Prevention',
      lead: 'Eliminate manual typing errors, name-correction fees, and missing SSR contact ADMs. Scan passport MRZs into Amadeus (1A) and Sabre (1S) commands and generate multi-language itinerary cards—100% locally inside Chrome.',
      heroPrimaryCta: {
        label: 'Add to Chrome — Free',
        href: '/get-started?solution=gds-workflow',
        hasChromeLogo: true,
      },
      heroSecondaryCta: {
        label: 'Explore Features',
        href: '#live-demo',
      },
      heroVisual: {
        image: gdsHeroImg,
        alt: 'GDS Pro passport scanner reading a Saudi passport into Amadeus and Sabre terminals',
        caption: 'Instant Saudi & international passport OCR straight into Amadeus & Sabre',
      },
      tocLabel: 'On This Page',
      specs: [
        { label: 'GDS', value: 'Amadeus (1A) / Sabre (1S)' },
        { label: 'Compliance', value: 'ADM & APIS Safeguards' },
        { label: 'Privacy', value: '100% Local (Zero Server)' },
        {
          label: 'Queue',
          value: 'P1–P9 / 5 Languages',
          detail: 'English, Arabic, Urdu, Malayalam, Bengali',
        },
      ],
      sections: [
        {
          id: 'live-demo',
          title: '01. Interactive Passport Scanner & Family Queue (P1–P9)',
          body: [
            "Drag, drop, paste (Ctrl+V), or upload passport photos directly inside Chrome's native side panel or floating overlay to extract passenger names, passport numbers, nationality, date of birth, and expiry dates in seconds.",
            'Manage families and group bookings of up to 9 passengers (P1–P9) in a single session with automatic Adult (ADT), Child (CHD), and Infant (INF) passenger-type formatting.',
          ],
          bullets: [
            {
              label: 'Instant MRZ Recognition',
              text: 'Reads the 2-line passport Machine Readable Zone locally with clear field-by-field preview (Surname / Given Name, Passport No, Nationality ISO, DOB, Expiry).',
            },
            {
              label: 'Smart Validation Alerts',
              text: 'Automatically flags expired passports and checks infant (INF) age thresholds before you issue a ticket.',
            },
            {
              label: 'Flexible Workspace Modes',
              text: "Keep GDS Pro docked in Chrome's side panel alongside your GDS terminal, WhatsApp Web, and email, or switch to the compact floating overlay.",
            },
          ],
        },
        {
          id: 'adm-prevention',
          title: '02. Reduce Airline ADMs & Name-Correction Penalties',
          body: [
            'Manual typing under counter pressure is one of the leading causes of misspelled passenger names, invalid passport numbers, missing CTCM/CTCE contact lines, and infant age mismatches—triggering costly airline Agency Debit Memos (ADMs) and ticket reissue penalties.',
            'GDS Pro standardizes and validates critical passenger data directly from the passport MRZ before entry into your terminal:',
          ],
          bullets: [
            {
              label: 'Exact MRZ Name & Document Parsing',
              text: 'Captures exact ICAO MRZ spelling and document numbers to prevent manual typo ADMs and denied-boarding discrepancies.',
            },
            {
              label: 'IATA Resolution 830d Contact Compliance',
              text: 'Formats mandatory passenger mobile (CTCM) and email (CTCE) entries—or CTCR refusal entries—helping prevent missing-contact ADMs.',
            },
            {
              label: 'Pre-Insertion Command Preview',
              text: 'Lets agents visually verify the exact NM1 / SR DOCS / 3DOCS syntax side-by-side with the scanned passport data before clicking insert.',
            },
          ],
        },
        {
          id: 'gds-commands',
          title: '03. Amadeus (1A) & Sabre (1S) Commands & SSR Contacts',
          body: [
            'Switch seamlessly between Amadeus (1A) and Sabre (1S) syntax with one click—or let GDS Pro auto-detect your active GDS tab—to inject Name, APIS, and Contact entries directly into your booking screen.',
            'Select from 110+ airlines with visual carrier badges (SV, EK, QR, EY, FZ, TK, LH, BA, SQ, plus YY All Airlines Broadcast) or enter any two-letter IATA code.',
          ],
          visual: {
            image: gdsDeskImg,
            alt: 'Travel desk agent scanning a passport into Amadeus Selling Platform Connect with GDS Pro',
            caption: 'Desk-ready passport reader & one-click passenger insertion',
          },
          bullets: [
            {
              label: 'Amadeus (1A) Formatting',
              text: 'Inserts NM1 passenger names, SR DOCS APIS lines, and SR CTCM / SR CTCE / SR CTCR entries.',
            },
            {
              label: 'Sabre (1S) Formatting',
              text: 'Inserts passenger name fields, 3DOCS APIS lines, and 3CTCM / 3CTCE / 3CTCR entries.',
            },
            {
              label: 'Smart SSR Email & Agency AP Presets',
              text: "Automatically strips + and spaces from mobile numbers, converts email symbols (@ to //, _ to .., - to ./), and saves your agency's default AP line locally for one-click insertion.",
            },
          ],
        },
        {
          id: 'itinerary-cards',
          title: '04. Visual Multi-Language PNG Itinerary Cards',
          body: [
            'Paste raw GDS flight segments to generate crisp, client-ready PNG itinerary cards in Light, Dark, or Green themes across 5 languages—English, Arabic, Urdu, Malayalam, and Bengali.',
            'Send professional visual itineraries to passengers in seconds without exposing internal cryptic GDS codes.',
          ],
          bullets: [
            {
              label: 'One-Click WhatsApp & Email Sharing',
              text: 'Use Copy Image or Download Image to paste crisp PNG cards directly into WhatsApp Web or email.',
            },
            {
              label: 'Customizable Booking Details',
              text: 'Toggle optional PNR display (Show/Hide PNR), booking status (Confirmed / On Hold), baggage allowance, and total fare.',
            },
            {
              label: 'Custom Agency Branding',
              text: 'Upload your own agency logo locally so every itinerary card carries your brand identity.',
            },
          ],
        },
        {
          id: 'local-privacy',
          title: '05. 100% Local Browser Privacy & Non-Affiliation',
          body: [
            "Built specifically for travel agency data security: all passport images, MRZ fields, and flight segments are processed 100% locally inside your Google Chrome browser using Chrome's side panel and isolated offscreen OCR.",
          ],
          bullets: [
            {
              label: 'Zero External Server Transmission',
              text: 'No passport photos, MRZ strings, PNRs, or passenger contact details are ever uploaded, transmitted, logged, or stored on external servers.',
            },
            {
              label: 'Local Preferences Only',
              text: 'Only non-sensitive settings (UI theme, saved default agency AP line, and uploaded company logo) are stored locally via chrome.storage.local.',
            },
            {
              label: 'No Tracking or Ads',
              text: 'GDS Pro contains zero third-party analytics, advertising SDKs, or tracking scripts.',
            },
          ],
          note: {
            label: 'Independent Productivity Tool',
            text: 'GDS Pro is an independent Chrome Extension developed by FlyO2.com for compatibility with Amadeus and Sabre web terminals and is not affiliated with, endorsed by, or sponsored by Amadeus IT Group or Sabre Corporation.',
          },
        },
      ],
      ctaHeading: 'Deploy GDS Pro across your agency desks',
      ctaLead:
        'Connect with our team for agency-wide GDS Pro licensing, custom mid-office API bridges, or workflow automation.',
      ctaButton: 'Request GDS Pro Access',
      supportButton: 'Email Support@flyO2.com',
    },
    ar: {
      backToHome: 'العودة إلى Flyo2.com',
      eyebrow: 'FlyO2.com — إضافة Google Chrome وأتمتة المكتب',
      title: 'GDS Pro — أتمتة الجوازات بنقرة واحدة ومنع غرامات ADM',
      lead: 'تخلّص من أخطاء الإدخال اليدوي ورسوم تعديل الأسماء وغرامات ADM الناتجة عن نقص بيانات التواصل SSR. امسح سطر MRZ من الجواز إلى أوامر أماديوس (1A) وسيبر (1S) وأنشئ بطاقات خط سير متعددة اللغات—محلياً 100% داخل Chrome.',
      heroPrimaryCta: {
        label: 'أضف إلى Chrome — مجاناً',
        href: '/ar/get-started?solution=gds-workflow',
        hasChromeLogo: true,
      },
      heroSecondaryCta: {
        label: 'استكشف المميزات',
        href: '#live-demo',
      },
      heroVisual: {
        image: gdsHeroImg,
        alt: 'ماسح الجوازات في GDS Pro يقرأ جواز السفر السعودي ويرسله إلى أماديوس وسيبر',
        caption: 'مسح فوري لجواز السفر السعودي والدولي وإدراج مباشر في أماديوس وسيبر',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'الأنظمة', value: 'Amadeus (1A) / Sabre (1S)' },
        { label: 'الامتثال', value: 'حماية ADM و APIS' },
        { label: 'الخصوصية', value: 'محلي 100% (دون خوادم)' },
        {
          label: 'الطابور',
          value: 'P1–P9 / 5 لغات',
          detail: 'الإنجليزية، العربية، الأردو، المالايالامية، البنغالية',
        },
      ],
      sections: [
        {
          id: 'live-demo',
          title: '01. ماسح الجوازات التفاعلي وقائمة العائلة (P1–P9)',
          body: [
            'اسحب أو أفلت أو الصق (Ctrl+V) أو ارفع صور الجوازات مباشرة داخل اللوحة الجانبية الأصلية لمتصفح Chrome أو النافذة العائمة لاستخراج أسماء المسافرين وأرقام الجوازات والجنسية وتاريخ الميلاد والانتهاء خلال ثوانٍ.',
            'أدر حجوزات العائلات والمجموعات حتى 9 مسافرين (P1–P9) في جلسة واحدة مع تنسيق تلقائي لنوع المسافر: بالغ (ADT)، طفل (CHD)، رضيع (INF).',
          ],
          bullets: [
            {
              label: 'قراءة فورية لسطر MRZ',
              text: 'يقرأ المنطقة المقروءة آلياً المكونة من سطرين محلياً مع معاينة واضحة لكل حقل (اللقب / الاسم الأول، رقم الجواز، رمز الجنسية ISO، تاريخ الميلاد، الانتهاء).',
            },
            {
              label: 'تنبيهات تحقق ذكية',
              text: 'يكتشف الجوازات المنتهية تلقائياً ويتحقق من حدود عمر الرضيع (INF) قبل إصدار التذكرة.',
            },
            {
              label: 'أوضاع عمل مرنة',
              text: 'أبقِ GDS Pro مثبّتاً في اللوحة الجانبية لمتصفح Chrome بجانب شاشة GDS وواتساب ويب والبريد الإلكتروني، أو بدّل إلى النافذة العائمة المدمجة.',
            },
          ],
        },
        {
          id: 'adm-prevention',
          title: '02. تقليل غرامات ADM ورسوم تعديل الأسماء',
          body: [
            'يُعد الإدخال اليدوي تحت ضغط العمل من أبرز أسباب الأخطاء الإملائية في الأسماء وأرقام الجوازات ونقص أسطر التواصل CTCM/CTCE وتعارض أعمار الرضع—ما يؤدي إلى غرامات ADM مكلفة ورسوم إعادة إصدار التذاكر.',
            'يوحّد GDS Pro ويتحقق من بيانات المسافرين الحساسة مباشرة من سطر MRZ قبل إدراجها في المحطة:',
          ],
          bullets: [
            {
              label: 'قراءة دقيقة للاسم ورقم الوثيقة من MRZ',
              text: 'يلتقط التهجئة الرسمية وفق معيار ICAO وأرقام الجوازات لمنع غرامات الأخطاء الإملائية ومشكلات رفض الصعود.',
            },
            {
              label: 'الامتثال لقرار IATA رقم 830d لبيانات التواصل',
              text: 'ينسّق إدخالات جوال المسافر (CTCM) والبريد الإلكتروني (CTCE)—أو رفض الإفصاح (CTCR)—لتفادي غرامات نقص بيانات التواصل.',
            },
            {
              label: 'معاينة الأوامر قبل الإدراج',
              text: 'يتيح للموظف التحقق بصرياً من صيغة NM1 / SR DOCS / 3DOCS الدقيقة بجانب بيانات الجواز الممسوح قبل النقر على إدراج.',
            },
          ],
        },
        {
          id: 'gds-commands',
          title: '03. أوامر أماديوس (1A) وسيبر (1S) وبيانات التواصل SSR',
          body: [
            'بدّل بسلاسة بين صيغة أماديوس (1A) وسيبر (1S) بنقرة واحدة—أو دع GDS Pro يكتشف تبويب GDS النشط تلقائياً—لإدراج بيانات الاسم و APIS والتواصل مباشرة في شاشة الحجز.',
            'اختر من أكثر من 110 شركة طيران بشارات مرئية (SV, EK, QR, EY, FZ, TK, LH, BA, SQ إضافة إلى YY لجميع الشركات) أو أدخل أي رمز IATA مكوّن من حرفين.',
          ],
          visual: {
            image: gdsDeskImg,
            alt: 'موظف حجز يستخدم نظام أماديوس مع إضافة GDS Pro وقارئ الجوازات',
            caption: 'سير عمل فوري من قارئ الجوازات وإضافة GDS Pro إلى شاشة أماديوس',
          },
          bullets: [
            {
              label: 'تنسيق أماديوس (1A)',
              text: 'يدرج أسماء المسافرين NM1 وأسطر SR DOCS لبيانات APIS وإدخالات SR CTCM / SR CTCE / SR CTCR.',
            },
            {
              label: 'تنسيق سيبر (1S)',
              text: 'يدرج حقول أسماء المسافرين وأسطر 3DOCS لبيانات APIS وإدخالات 3CTCM / 3CTCE / 3CTCR.',
            },
            {
              label: 'معالجة ذكية للبريد الإلكتروني وإعدادات AP الافتراضية',
              text: 'يزيل رمز + والمسافات من أرقام الجوال تلقائياً، ويحوّل رموز البريد (@ إلى //، و _ إلى ..، و - إلى ./)، ويحفظ سطر AP الافتراضي لوكالتك محلياً للإدراج بنقرة واحدة.',
            },
          ],
        },
        {
          id: 'itinerary-cards',
          title: '04. بطاقات خط سير PNG مرئية بـ 5 لغات',
          body: [
            'الصق مقاطع الرحلة الخام من نظام GDS لتوليد بطاقات PNG واضحة وجاهزة للعميل بالثيم الفاتح أو الداكن أو الأخضر عبر 5 لغات—الإنجليزية والعربية والأردو والمالايالامية والبنغالية.',
            'أرسل خطوط سير مرئية احترافية للمسافرين خلال ثوانٍ دون إظهار رموز GDS المعقدة.',
          ],
          bullets: [
            {
              label: 'مشاركة فورية عبر واتساب والبريد',
              text: 'استخدم زر نسخ الصورة أو تحميل الصورة للصق بطاقات PNG عالية الوضوح مباشرة في واتساب ويب أو البريد الإلكتروني.',
            },
            {
              label: 'تفاصيل حجز قابلة للتخصيص',
              text: 'تحكم في إظهار أو إخفاء رمز PNR، وحالة الحجز (مؤكد / قيد الانتظار)، ووزن الأمتعة، وإجمالي السعر.',
            },
            {
              label: 'هوية وكالتك المخصصة',
              text: 'ارفع شعار وكالتك محلياً لتحمل كل بطاقة خط سير هويتك التجارية.',
            },
          ],
        },
        {
          id: 'local-privacy',
          title: '05. خصوصية ومعالجة محلية 100% وعدم الارتباط الرسمي',
          body: [
            'مصمم خصيصاً لأمن بيانات وكالات السفر: تُعالج جميع صور الجوازات وحقول MRZ ومقاطع الرحلة محلياً 100% داخل متصفح Google Chrome باستخدام اللوحة الجانبية ومعالجة OCR المعزولة.',
          ],
          bullets: [
            {
              label: 'عدم إرسال أي بيانات لخوادم خارجية',
              text: 'لا يتم رفع أو إرسال أو تسجيل أو تخزين أي صور جوازات أو نصوص MRZ أو رموز PNR أو أرقام تواصل على خوادم خارجية مطلقاً.',
            },
            {
              label: 'تفضيلات محلية فقط',
              text: 'تُحفظ الإعدادات غير الحساسة فقط (المظهر، سطر AP الافتراضي للوكالة، والشعار المرفوع) محلياً عبر chrome.storage.local.',
            },
            {
              label: 'دون تتبع أو إعلانات',
              text: 'لا تحتوي إضافة GDS Pro على أي تحليلات طرف ثالث أو أدوات إعلانية أو نصوص تتبع.',
            },
          ],
          note: {
            label: 'أداة إنتاجية مستقلة',
            text: 'إضافة GDS Pro هي إضافة Chrome مستقلة طوّرتها FlyO2.com لتتوافق مع محطات الويب الخاصة بـ Amadeus و Sabre وليست تابعة أو معتمدة أو مدعومة من قبل Amadeus IT Group أو Sabre Corporation.',
          },
        },
      ],
      ctaHeading: 'فعّل GDS Pro لموظفي الحجز في وكالتك',
      ctaLead:
        'تواصل معنا لتفعيل تراخيص GDS Pro لمكتبك أو ربط أنظمة المحاسبة والمكاتب الخلفية عبر API.',
      ctaButton: 'طلب تفعيل GDS Pro',
      supportButton: 'مراسلة Support@flyO2.com',
    },
  },
  'iata-setup': {
    en: {
      backToHome: 'Back to Flyo2.com',
      eyebrow: 'FlyO2.com - Accredited BSP Settlement & GDS Contracts',
      title: 'Pre-Paid IATA (EasyPay) Setup & BSP Liquidity',
      lead: 'Unlock direct IATA BSP ticketing using a pre-funded pay-as-you-go wallet—eliminating heavy multi-month bank guarantees while keeping full financial control.',
      heroVisual: {
        image: iataHeroImg,
        alt: 'IATA EasyPay pre-paid BSP settlement emblem on dark obsidian backdrop',
        caption: 'Pay-as-you-go IATA EasyPay wallet for direct BSP ticketing',
      },
      tocLabel: 'On this page',
      specs: [
        { label: 'Funding', value: 'Pay-As-You-Go' },
        { label: 'Verification', value: '7–12 Weeks' },
        { label: 'Guarantee', value: 'None Required' },
        { label: 'GDS Pairing', value: 'Amadeus / Sabre' },
      ],
      sections: [
        {
          id: 'easypay-model',
          title: '01. Pay-As-You-Go BSP Without Capital Lockup',
          body: [
            'Traditional IATA accreditation often immobilizes substantial agency liquidity inside bank guarantees. IATA EasyPay replaces heavy collateral with an agile pre-funded wallet.',
            'Your agency retains full working capital flexibility while issuing airline tickets directly across BSP markets.',
          ],
          bullets: [
            'Zero multi-month bank guarantee lockup required',
            'Immediate BSP ticket issuance upon wallet funding',
            'Reduced financial risk and cleaner cash-flow management',
          ],
        },
        {
          id: 'onboarding-filing',
          title: '02. Eligibility Audit & IATA Portal Filing',
          body: [
            'We guide your travel agency through every step of IATA EasyPay eligibility checks, corporate documentation preparation, and portal filing over a typical 7 to 12 week verification window.',
          ],
          bullets: [
            'Pre-filing corporate and financial compliance checklist',
            'Step-by-step IATA Customer Portal submission guidance',
            'Coordination until EasyPay wallet activation is live',
          ],
        },
        {
          id: 'controls-reconciliation',
          title: '03. Daily Controls & Finance Reconciliation',
          body: [
            'Configure wallet top-up routines, daily ticketing thresholds, and structured BSP reporting aligned with your accounting team.',
          ],
          visual: {
            image: iataDashboardImg,
            alt: 'IATA EasyPay and BSP settlement dashboard showing wallet balance and airline ticketing controls',
            caption: 'EasyPay wallet liquidity tracking & daily BSP settlement oversight',
          },
        },
        {
          id: 'incentive-contracts',
          title: '04. Pairing with Amadeus & Sabre Incentive Contracts',
          body: [
            'Once BSP issuance is active, FlyO2 helps structure competitive Amadeus and Sabre segment-incentive agreements with clean clawback safeguards and quarterly tier reviews.',
          ],
          visual: {
            image: gdsIncentiveImg,
            alt: 'Global flight segment network growth and airline GDS partnership analytics',
            caption: 'Segment growth modeling & commercial Amadeus / Sabre incentive tiers',
          },
        },
      ],
      ctaHeading: 'Start your Pre-Paid IATA (EasyPay) onboarding',
      ctaLead:
        'Share your agency country, current accreditation status, and expected monthly ticketing volume.',
      ctaButton: 'Start EasyPay Setup',
      supportButton: 'Email Support@flyO2.com',
    },
    ar: {
      backToHome: 'العودة إلى Flyo2.com',
      eyebrow: 'FlyO2.com - اعتماد أياتا وتسوية BSP',
      title: 'تفعيل نظام أياتا مسبق الدفع (EasyPay) وإعداد BSP',
      lead: 'أصدر تذاكر IATA BSP مباشرة عبر محفظة دفع مسبق مرنة—دون الحاجة إلى تجميد سيولة ضخمة في ضمانات بنكية مع تحكم مالي يومي كامل.',
      heroVisual: {
        image: iataHeroImg,
        alt: 'شعار IATA EasyPay للتسوية مسبقة الدفع لتذاكر BSP',
        caption: 'محفظة IATA EasyPay مسبقة الدفع لإصدار تذاكر BSP مباشرة',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'التمويل', value: 'دفع مسبق' },
        { label: 'التوثيق', value: '7–12 أسبوعاً' },
        { label: 'الضمان البنكي', value: 'غير مطلوب' },
        { label: 'الربط', value: 'أماديوس / سيبر' },
      ],
      sections: [
        {
          id: 'easypay-model',
          title: '01. إصدار BSP دون تجميد رأس المال',
          body: [
            'تتطلب الاعتمادات التقليدية أحياناً حجز سيولة كبيرة في ضمانات وخطابات اعتماد بنكية، بينما يمنحك IATA EasyPay محفظة مموّلة مسبقاً بنظام الدفع حسب الاستخدام.',
            'تحتفظ وكالتك بمرونة رأس المال العامل مع القدرة على إصدار تذاكر الطيران مباشرة عبر BSP.',
          ],
          bullets: [
            'عدم تجميد السيولة في ضمانات بنكية ثقيلة',
            'إصدار فوري للتذاكر بمجرد تمويل المحفظة',
            'إدارة أكثر كفاءة للتدفقات النقدية اليومية',
          ],
        },
        {
          id: 'onboarding-filing',
          title: '02. فحص الأهلية والتقديم على بوابة أياتا',
          body: [
            'نرافق وكالتك في كل خطوة بدءاً من مراجعة متطلبات الأهلية وتجهيز المستندات النظامية وحتى استكمال التقديم على بوابة أياتا خلال 7 إلى 12 أسبوعاً.',
          ],
          bullets: [
            'قائمة تدقيق متكاملة للمستندات المالية والتجارية',
            'إرشاد خطوة بخطوة لتقديم الطلب عبر بوابة IATA',
            'متابعة مستمرة حتى تفعيل حساب المحفظة والبدء بالإصدار',
          ],
        },
        {
          id: 'controls-reconciliation',
          title: '03. ضوابط الإصدار اليومية والمطابقة المحاسبية',
          body: [
            'تهيئة آليات شحن المحفظة وسقوف الإصدار اليومية وتقارير تسوية BSP بما يتوافق مع فريق المحاسبة في الوكالة.',
          ],
          visual: {
            image: iataDashboardImg,
            alt: 'لوحة متابعة رصيد محفظة IATA EasyPay وتسويات تذاكر BSP',
            caption: 'مراقبة رصيد محفظة EasyPay وتقارير التسوية اليومية',
          },
        },
        {
          id: 'incentive-contracts',
          title: '04. الربط مع عقود حوافز أماديوس وسيبر',
          body: [
            'بالتوازي مع تفعيل EasyPay، نساعدك على هيكلة عقود حوافز مقاطع تنافسية مع أماديوس وسيبر وحماية الشرائح الإنتاجية ربع السنوية.',
          ],
          visual: {
            image: gdsIncentiveImg,
            alt: 'تحليلات نمو مقاطع السفر واتفاقيات الحوافز التجارية مع أماديوس وسيبر',
            caption: 'هيكلة شرائح الحوافز التجارية وتعظيم عوائد المقاطع',
          },
        },
      ],
      ctaHeading: 'ابدأ تفعيل حساب IATA EasyPay لوكالتك',
      ctaLead:
        'شاركنا دولة الوكالة وحالة الاعتماد الحالية وحجم المبيعات الشهري المتوقع للبدء فوراً.',
      ctaButton: 'بدء تفعيل EasyPay',
      supportButton: 'مراسلة Support@flyO2.com',
    },
  },
  'digital-marketing': {
    en: {
      backToHome: 'Back to Flyo2.com',
      eyebrow: 'FlyO2.com - Travel Growth & Performance',
      title: 'Digital Marketing for Travel Agencies & OTAs',
      lead: 'Scale direct flight bookings, Umrah & holiday inquiries, and corporate travel leads across KSA, UAE, and the GCC through bilingual search, social, and conversion optimization.',
      heroVisual: {
        image: marketingHeroImg,
        alt: 'GCC travel digital marketing strategist reviewing search and booking analytics in Riyadh',
        caption: 'Data-driven travel acquisition campaigns managed from KSA & UAE',
      },
      tocLabel: 'On this page',
      specs: [
        { label: 'Channels', value: 'Google & Meta' },
        { label: 'Markets', value: 'KSA & UAE' },
        { label: 'Creatives', value: 'EN & AR' },
        { label: 'Tracking', value: 'Booking ROI' },
      ],
      sections: [
        {
          id: 'search-campaigns',
          title: '01. High-Intent Flight & Holiday Search Ads',
          body: [
            'Capture travelers actively searching route-specific keywords across Riyadh, Jeddah, Dubai, and regional corridors with tightly segmented Arabic and English Google Search campaigns.',
            'Every campaign links directly to pre-filtered booking landing pages or instant WhatsApp and call-desk inquiry funnels so ad spend translates cleanly into confirmed PNRs.',
          ],
          bullets: [
            'Route-level keyword architecture for domestic & international sectors',
            'Arabic & English responsive search ads tailored to GCC travelers',
            'Negative-keyword hygiene to eliminate wasted clicks and non-booking traffic',
          ],
        },
        {
          id: 'social-funnels',
          title: '02. Bilingual Social Media & Retargeting Funnels',
          body: [
            'Promote seasonal offers, Eid and national holiday packages, Umrah groups, and VIP hotel deals across Instagram, Snapchat, TikTok, and Meta with dynamic audience retargeting.',
          ],
          visual: {
            image: marketingRoiImg,
            alt: 'FlyO2.com campaign analytics dashboard displaying Riyadh to Jeddah flight conversion ROI',
            caption: 'FlyO2.com route-level attribution tracking cost per booking & ROAS',
          },
          bullets: [
            'Arabic-first short-form reels and visual fare cards built for mobile travelers',
            'Pixel & conversion API tracking connected directly to your OTA checkout',
            'Automated retargeting for abandoned flight searches and quote requests',
          ],
        },
        {
          id: 'seo-brand',
          title: '03. Local SEO & Destination Landing Pages',
          body: [
            'Build long-term organic visibility across city-pair searches, airline pages, and Umrah or corporate travel guides without relying 100% on paid clicks.',
            'Fast bilingual landing pages engineered for Google Core Web Vitals improve quality scores and lower cost-per-acquisition across every paid channel.',
          ],
        },
        {
          id: 'attribution',
          title: '04. Transparent Cost-Per-Booking Reporting',
          body: [
            'Track cost per lead, cost per ticket issued, and return on ad spend (ROAS) weekly with direct oversight from our regional growth specialists in KSA & UAE.',
          ],
          bullets: [
            'Dedicated KSA & UAE account strategy and bi-weekly optimization sprints',
            'Clear separation between brand demand, route ads, and remarketing ROI',
            'Seamless coordination between your marketing funnel and OTA checkout',
          ],
        },
      ],
      ctaHeading: 'Ready to grow direct travel bookings?',
      ctaLead:
        'Share your priority routes, target markets across KSA & UAE, and monthly growth goals to launch your campaign plan.',
      ctaButton: 'Request Marketing Consultation',
      supportButton: 'Email Support@flyO2.com',
    },
    ar: {
      backToHome: 'العودة إلى Flyo2.com',
      eyebrow: 'FlyO2.com - التسويق الرقمي ونمو المبيعات',
      title: 'التسويق الرقمي لوكالات السفر ومواقع الحجز (OTA)',
      lead: 'ضاعف حجوزات الطيران المباشرة وطلبات الباقات السياحية والعمرة وحسابات الشركات عبر السعودية والإمارات والخليج من خلال حملات البحث والتواصل الاجتماعي المحسّنة للتحويل.',
      heroVisual: {
        image: marketingHeroImg,
        alt: 'خبير تسويق رقمي خليجي يراجع تحليلات حملات الطيران والسفر في الرياض',
        caption: 'إدارة حملات الاستحواذ والنمو السياحي عبر مكاتبنا في السعودية والإمارات',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'القنوات', value: 'Google و Meta' },
        { label: 'الأسواق', value: 'السعودية والإمارات' },
        { label: 'المحتوى', value: 'عربي و EN' },
        { label: 'التقارير', value: 'عائد الحجوزات' },
      ],
      sections: [
        {
          id: 'search-campaigns',
          title: '01. إعلانات البحث عالية النية للطيران والباقات',
          body: [
            'استقطب المسافرين الباحثين فعلياً عن خطوط الطيران بين الرياض وجدة ودبي والوجهات العالمية عبر حملات Google Search دقيقة باللغتين العربية والإنجليزية.',
            'تُربط الإعلانات مباشرة بصفحات هبوط مخصصة أو مسارات الحجز الفوري وواتساب لتحويل النقرات إلى حجوزات مؤكدة.',
          ],
          bullets: [
            'هيكلة كلمات مفتاحية على مستوى كل مسار جوي محلي ودولي',
            'نصوص إعلانية عربية وإنجليزية موجهة لجمهور المسافرين في الخليج',
            'تنقية مستمرة للكلمات السلبية لتقليل الهدر ورفع جودة الحجوزات',
          ],
        },
        {
          id: 'social-funnels',
          title: '02. حملات التواصل الاجتماعي وإعادة الاستهداف',
          body: [
            'سوّق عروض المواسم وإجازات الأعياد وبرامج العمرة والفنادق عبر إنستغرام وسناب شات وتيك توك مع إعادة استهداف ذكية للزوار.',
          ],
          visual: {
            image: marketingRoiImg,
            alt: 'لوحة تحليلات حملات FlyO2.com تعرض عائد الإعلانات لحجوزات الرياض إلى جدة',
            caption: 'متابعة دقيقة لتكلفة كل حجز والعائد على الإنفاق الإعلاني عبر FlyO2.com',
          },
          bullets: [
            'محتوى مرئي باللغة العربية مصمم خصيصاً لمتصفحي الجوال',
            'ربط Pixel و Conversion API مباشرة مع خطوات الدفع في موقع OTA',
            'إعادة استهداف تلقائية لمن لم يُكملوا حجز الرحلة أو طلب السعر',
          ],
        },
        {
          id: 'seo-brand',
          title: '03. تحسين محركات البحث (SEO) وصفحات الوجهات',
          body: [
            'ابنِ حضوراً مستداماً في نتائج البحث لخطوط الطيران والوجهات السياحية دون الاعتماد الكلي على الإعلانات المدفوعة.',
            'صفحات هبوط ثنائية اللغة فائقة السرعة ترفع نقاط الجودة وتخفض تكلفة الاستحواذ عبر جميع المنصات.',
          ],
        },
        {
          id: 'attribution',
          title: '04. تقارير شفافة لتكلفة الحجز والعائد (ROAS)',
          body: [
            'تابع تكلفة كل عميل محتمل وكل تذكرة مُصدرة أسبوعياً بإشراف مباشر من فريق النمو الإقليمي في السعودية والإمارات.',
          ],
          bullets: [
            'إدارة مخصصة من مكاتبنا في السعودية والإمارات مع تحسينات دورية',
            'فصل واضح بين نتائج البحث المباشر وحملات العلامة وإعادة الاستهداف',
            'تكامل تام بين مسار التسويق وصفحة الدفع في منصة وكالتك',
          ],
        },
      ],
      ctaHeading: 'هل أنت مستعد لمضاعفة الحجوزات المباشرة لوكالتك؟',
      ctaLead:
        'شاركنا الوجهات ذات الأولوية وأسواقك المستهدفة في السعودية والإمارات لبدء خطة النمو الرقمي.',
      ctaButton: 'طلب استشارة التسويق الرقمي',
      supportButton: 'مراسلة Support@flyO2.com',
    },
  },
}

const slugToSolutionId: Record<Flyo2HeaderSlug, Flyo2SolutionId> = {
  'ota-solutions': 'custom-ota',
  'gds-pro': 'gds-workflow',
  'iata-setup': 'iata-easypay',
  'digital-marketing': 'digital-marketing',
}

export function Flyo2SolutionView({
  slug,
  initialLocale = 'en',
}: {
  slug: Flyo2HeaderSlug
  initialLocale?: Flyo2Locale
}) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)
  const isAr = locale === 'ar'
  const copy = solutionPageCopy[slug][locale]
  const solutionId = slugToSolutionId[slug]

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [locale, isAr])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetUrl = next === 'ar' ? `/ar/${slug}` : `/${slug}`
      if (window.location.pathname !== targetUrl) {
        window.history.replaceState(null, '', targetUrl)
      }
    }
  }

  const basePath = isAr ? '/ar' : ''
  const inquiryHref = `${basePath}/get-started?solution=${solutionId}`

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      lang={locale}
      className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#05070A] text-[#F8FAFC] antialiased"
    >
      {/* Subtle Cyber-Grid Backdrop & Ambient Radial Highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(56,189,248,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -start-40 -top-40 size-[520px] rounded-full bg-[#38BDF8]/10 blur-[140px]" />
        <div className="absolute -end-32 top-1/4 size-[560px] rounded-full bg-[#7C3AED]/15 blur-[150px]" />
      </div>
      <Flyo2Header
        locale={locale}
        activePage={slug}
        onSwitchLocale={handleSwitchLocale}
        inquirySolution={solutionId}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <Link
          href={basePath || '/'}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-[#38BDF8]"
        >
          <ArrowLeft className={`size-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{copy.backToHome}</span>
        </Link>

        <div className="mt-6 grid gap-8 border-b border-white/[0.08] pb-8 sm:mt-8 sm:pb-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8] rtl:normal-case rtl:tracking-normal">
              {copy.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl text-balance text-[1.85rem] font-bold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
              {copy.lead}
            </p>

            {(copy.heroPrimaryCta || copy.heroSecondaryCta) && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {copy.heroPrimaryCta && (
                  <Link
                    href={copy.heroPrimaryCta.href}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-6 text-sm font-bold text-[#05070A] shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.02] sm:w-auto"
                  >
                    {copy.heroPrimaryCta.hasChromeLogo && (
                      <Image
                        src="/assets/chrome-logo.png"
                        alt="Google Chrome logo"
                        width={18}
                        height={18}
                        referrerPolicy="no-referrer"
                        className="shrink-0"
                      />
                    )}
                    <span>{copy.heroPrimaryCta.label}</span>
                  </Link>
                )}
                {copy.heroSecondaryCta && (
                  <a
                    href={copy.heroSecondaryCta.href}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-6 text-sm font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/45 hover:text-white sm:w-auto"
                  >
                    <span>{copy.heroSecondaryCta.label}</span>
                    <ArrowRight
                      className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            )}

            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {copy.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex min-h-[70px] flex-col items-center justify-center rounded-lg border border-white/[0.1] bg-[#0A0E14]/90 px-2.5 py-2.5 text-center transition-colors hover:border-[#38BDF8]/30"
                >
                  <p className="text-[11px] font-medium text-slate-400">{spec.label}</p>
                  {spec.hasChromeLogo ? (
                    <div className="mt-1 flex items-center justify-center gap-1.5 font-display text-[12px] font-semibold leading-tight tracking-tight text-white">
                      <Image
                        src="/assets/chrome-logo.png"
                        alt="Google Chrome logo"
                        width={15}
                        height={15}
                        referrerPolicy="no-referrer"
                        className="shrink-0"
                      />
                      <span>{spec.value}</span>
                    </div>
                  ) : (
                    <p className="mt-1 text-balance font-display text-[12px] font-semibold leading-tight tracking-tight text-white sm:text-[12.5px]">
                      {spec.value}
                    </p>
                  )}
                  {spec.detail && (
                    <p className="mt-1 text-[10px] leading-snug text-slate-400">{spec.detail}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0A0E14] shadow-2xl shadow-sky-950/30 lg:col-span-5">
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={copy.heroVisual.image}
                alt={copy.heroVisual.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0E14]/80 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute bottom-3 end-3 z-10 rounded-xl border border-[#38BDF8]/30 bg-[#05070A]/80 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md">
                <Flyo2Logo variant="dark" size="sm" />
              </div>
            </div>
          </figure>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Page sections" className="sticky top-28 space-y-2.5 text-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 rtl:normal-case rtl:tracking-normal">
                {copy.tocLabel}
              </p>
              {copy.sections.map((section, idx) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`block transition-colors hover:text-[#38BDF8] ${
                    idx === 0 ? 'font-medium text-sky-300' : 'text-slate-400'
                  }`}
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="max-w-3xl space-y-10">
            {copy.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-b border-white/[0.08] pb-10 last:border-b-0"
              >
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  {section.title}
                </h2>
                <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.id === 'live-demo' && slug === 'gds-pro' && (
                  <div className="mt-6">
                    <Flyo2GdsProShowcase locale={locale} />
                  </div>
                )}

                {section.visual && (
                  <figure className="mt-6 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0A0E14]/90">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={section.visual.image}
                        alt={section.visual.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 768px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0E14]/65 via-transparent to-transparent"
                      />
                      <div className="pointer-events-none absolute bottom-3 end-3 z-10 rounded-xl border border-[#38BDF8]/30 bg-[#05070A]/80 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md">
                        <Flyo2Logo variant="dark" size="sm" />
                      </div>
                    </div>
                  </figure>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 rounded-lg border border-white/[0.08] bg-[#0A0E14]/85 px-4 py-3.5">
                    {section.bullets.map((bullet) => {
                      const key = typeof bullet === 'string' ? bullet : `${bullet.label}-${bullet.text}`
                      return (
                        <li key={key} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-[#38BDF8]"
                            aria-hidden="true"
                          />
                          {typeof bullet === 'string' ? (
                            <span>{bullet}</span>
                          ) : (
                            <span>
                              {bullet.label && (
                                <strong className="font-semibold text-white">{bullet.label}: </strong>
                              )}
                              {bullet.text}
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}

                {section.note && (
                  <div className="mt-4 rounded-lg border border-[#38BDF8]/20 bg-[#0A1320]/70 px-4 py-3.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                    <strong className="font-semibold text-[#38BDF8]">{section.note.label}: </strong>
                    {section.note.text}
                  </div>
                )}
              </section>
            ))}

            {/* Conversion CTA */}
            <div className="rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#0F172A]/80 via-[#090D18]/90 to-[#060911]/95 px-6 py-8 text-center sm:px-8 sm:py-9">
              <h2 className="mx-auto max-w-xl text-2xl font-bold tracking-tight text-white">
                {copy.ctaHeading}
              </h2>
              <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-300">
                {copy.ctaLead}
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={inquiryHref}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-6 text-sm font-bold text-[#05070A] shadow-lg shadow-sky-500/20 transition-transform hover:scale-[1.02] sm:w-auto"
                >
                  <span>{copy.ctaButton}</span>
                  <ArrowRight
                    className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href="mailto:Support@flyO2.com"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-5 text-sm font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/45 hover:text-white sm:w-auto"
                >
                  <Mail className="size-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{copy.supportButton}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Flyo2OxygenFooter isAr={isAr} inquirySolution={solutionId} />
    </div>
  )
}
