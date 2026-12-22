'use client'

import { useEffect, useRef, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Clock,
  Coins,
  CreditCard,
  GitBranch,
  Languages,
  Layers,
  Mail,
  ScanText,
  ShieldCheck,
  Target,
  Terminal,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'
import otaHeroImg from '@/src/assets/images/ota_hero_karachi_clean.jpg'
import otaPlatformImg from '@/src/assets/images/gcc_ota_platform_ruh_jed.jpg'
import gdsHeroImg from '@/src/assets/images/gds_workflow_flyo2.jpg'
import gdsDeskImg from '@/src/assets/images/gcc_gds_desk_flyo2_final.jpg'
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

const solutionSpecIcons: Record<Flyo2HeaderSlug, LucideIcon[]> = {
  'ota-solutions': [Clock, Layers, Coins, Languages],
  'gds-pro': [Terminal, ScanText, ShieldCheck, Users],
  'iata-setup': [GitBranch, Clock, Building2, CreditCard],
  'digital-marketing': [Target, Languages, TrendingUp, BarChart3],
}

interface SolutionVisual {
  image: StaticImageData
  alt: string
  caption: string
}

interface SolutionBullet {
  label?: string
  text: string
}

interface SolutionCard {
  badge?: string
  title: string
  description: string
}

interface SolutionSection {
  id: string
  title: string
  body: string[]
  cards?: SolutionCard[]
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
  secondaryCta?: { label: string; href: string }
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
      lead: 'Launch a 24/7 branded booking portal on your domain—unifying live flights, hotels, rides, and activities with multi-currency checkout and automated ticketing.',
      heroVisual: {
        image: otaHeroImg,
        alt: 'FlyO2 custom OTA travel platform displaying global flight route connectivity',
        caption: 'Custom-branded OTA storefront & live global fare routing',
      },
      tocLabel: 'On this page',
      specs: [
        { label: 'Launch', value: '3–5 Weeks' },
        { label: 'Inventory', value: 'Flights, Stays & Rides' },
        { label: 'Currencies', value: 'SAR/AED/USD/EUR/GBP' },
        { label: 'Languages', value: 'English & Arabic' },
      ],
      sections: [
        {
          id: 'storefront',
          title: 'Branded Storefront Architecture',
          body: [
            'Expand your reach beyond walk-in clients with a high-speed travel portal that runs 100% under your own domain and visual identity—never redirecting travelers to generic third-party templates.',
            'Every search, fare-rule view, traveler form, and checkout screen supports full bilingual English (LTR) and Arabic (RTL) experiences out of the box.',
          ],
          bullets: [
            'Hosted natively on your agency domain with TLS 1.3 security',
            'Mobile-first booking flows for flights, stays, transfers, and experiences',
            'Real-time currency switching across SAR, AED, USD, EUR, and GBP',
          ],
        },
        {
          id: 'inventory',
          title: 'Unified Flight, Stay, Ride & Activity Inventory',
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
          title: 'Regional Payments, Mid-Office & Automated Ticketing',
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
          title: 'Deployment Roadmap & Deliverables',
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
      title: 'تطوير مواقع الحجز (OTA) ومحركات الطيران',
      lead: 'حوّل وكالتك لمنصة حجز تشتغل 24/7 باسمك ونطاقك—طيران وفنادق ومواصلات وأنشطة بدفع متعدد العملات وإصدار تذاكر آلي.',
      heroVisual: {
        image: otaHeroImg,
        alt: 'منصة OTA المخصصة من FlyO2 تعرض شبكة ربط الرحلات العالمية',
        caption: 'واجهة حجز مخصصة بهوية وكالتك مع ربط حي لخطوط الطيران العالمية',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'الإطلاق', value: '3–5 أسابيع' },
        { label: 'المخزون', value: 'طيران وفنادق ومواصلات' },
        { label: 'العملات', value: 'SAR/AED/USD/EUR/GBP' },
        { label: 'اللغات', value: 'English & Arabic' },
      ],
      sections: [
        {
          id: 'storefront',
          title: 'واجهة حجز بهوية وكالتك الكاملة',
          body: [
            'وسّع نطاق وصولك خارج عملاء الفرع عبر بوابة سفر فائقة السرعة تعمل بالكامل على نطاقك وهويتك البصرية دون تحويل المسافرين إلى قوالب خارجية تقليدية.',
            'تدعم جميع شاشات البحث وتفاصيل الأسعار وبيانات المسافرين والدفع اللغتين العربية (RTL) والإنجليزية بشكل أصيل.',
          ],
          bullets: [
            'استضافة كاملة على نطاق وكالتك مع تشفير TLS 1.3',
            'تجربة حجز متجاوبة للجوال للطيران والإقامة والمواصلات والأنشطة',
            'تحويل فوري بين عملات SAR و AED و USD و EUR و GBP',
          ],
        },
        {
          id: 'inventory',
          title: 'مخزون موحد للطيران والفنادق والمواصلات والأنشطة',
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
          title: 'المدفوعات الإقليمية والمكتب الأوسط وإصدار التذاكر الآلي',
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
          title: 'خارطة الإطلاق ومخرجات المشروع',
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
      eyebrow: 'FlyO2.com — Chrome Extension & Desk Automation',
      title: 'GDS Pro — Passport, ID & Iqama Automation',
      lead: 'Eliminate typing errors and SSR contact ADMs. Scan passports, GCC IDs, and Iqamas straight into Amadeus (1A) and Sabre (1S)—100% locally in Chrome.',
      heroPrimaryCta: {
        label: 'Add to Chrome — Free',
        href: '/get-started?solution=gds-workflow',
        hasChromeLogo: true,
      },
      heroVisual: {
        image: gdsHeroImg,
        alt: 'GDS Pro document scanner reading a Saudi passport, GCC National ID, or Iqama ID into Amadeus and Sabre terminals',
        caption: 'Instant passport, GCC National ID & Iqama ID OCR straight into Amadeus & Sabre',
      },
      tocLabel: 'On This Page',
      specs: [
        { label: 'GDS', value: 'Amadeus (1A) / Sabre (1S)' },
        { label: 'Documents', value: 'Passport, ID & Iqama' },
        { label: 'Privacy', value: '100% Local (No Server)' },
        { label: 'Queue', value: 'P1–P9 • 5 Languages' },
      ],
      sections: [
        {
          id: 'live-demo',
          title: 'Interactive Document Scanner & Family Queue (P1–P9)',
          body: [
            "Drag, drop, paste (Ctrl+V), or upload passport, GCC National ID, or Iqama ID photos directly inside Chrome's native side panel or floating overlay to extract passenger names, document numbers, nationality, date of birth, and expiry dates in seconds.",
            'Manage families and group bookings of up to 9 passengers (P1–P9) in a single session with automatic Adult (ADT), Child (CHD), and Infant (INF) passenger-type formatting.',
          ],
          bullets: [
            {
              label: 'Instant OCR & MRZ Recognition',
              text: 'Reads passport MRZ zones, GCC National IDs, and Iqama IDs locally with clear field-by-field preview (Surname / Given Name, Document No, Nationality ISO, DOB, Expiry).',
            },
            {
              label: 'Smart Validation Alerts',
              text: 'Automatically flags expired documents and checks infant (INF) age thresholds before you issue a ticket.',
            },
            {
              label: 'Flexible Workspace Modes',
              text: "Keep GDS Pro docked in Chrome's side panel alongside your GDS terminal, WhatsApp Web, and email, or switch to the compact floating overlay.",
            },
          ],
        },
        {
          id: 'adm-prevention',
          title: 'Reduce Airline ADMs & Name-Correction Penalties',
          body: [
            'Manual typing under counter pressure is one of the leading causes of misspelled passenger names, invalid passport or ID numbers, missing CTCM/CTCE contact lines, and infant age mismatches—triggering costly airline Agency Debit Memos (ADMs) and ticket reissue penalties.',
            'GDS Pro standardizes and highlights critical passenger data extracted from passports, GCC National IDs, and Iqama IDs before entry into your terminal:',
          ],
          bullets: [
            {
              label: 'Structured Name & Document Parsing',
              text: 'Captures spelling and document numbers from passports, GCC National IDs, and Iqama IDs to help reduce manual typing errors and denied-boarding discrepancies.',
            },
            {
              label: 'IATA Resolution 830d Contact Compliance',
              text: 'Formats mandatory passenger mobile (CTCM) and email (CTCE) entries—or CTCR refusal entries—helping prevent missing-contact ADMs.',
            },
            {
              label: 'Pre-Insertion Command Preview',
              text: 'Lets agents visually verify the exact NM1 / SR DOCS / 3DOCS syntax side-by-side with the scanned passport, GCC National ID, or Iqama ID data before clicking insert.',
            },
          ],
        },
        {
          id: 'gds-commands',
          title: 'Amadeus (1A) & Sabre (1S) Commands & SSR Contacts',
          body: [
            'Switch seamlessly between Amadeus (1A) and Sabre (1S) syntax with one click—or let GDS Pro auto-detect your active GDS tab—to inject Name, APIS, and Contact entries directly into your booking screen.',
            'Select from 110+ airlines with visual carrier badges (SV, EK, QR, EY, FZ, TK, LH, BA, SQ, plus YY All Airlines Broadcast) or enter any two-letter IATA code.',
          ],
          visual: {
            image: gdsDeskImg,
            alt: 'Travel desk agent scanning a passport, GCC National ID, or Iqama ID into Amadeus Selling Platform Connect with GDS Pro',
            caption: 'Desk-ready passport, GCC National ID & Iqama ID reader with one-click insertion',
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
          title: 'Visual Multi-Language PNG Itinerary Cards',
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
          title: '100% Local Browser Privacy & Non-Affiliation',
          body: [
            "Built specifically for travel agency data security: all passport, GCC National ID, and Iqama ID images, MRZ fields, and flight segments are processed 100% locally inside your Google Chrome browser using Chrome's side panel and isolated offscreen OCR.",
          ],
          bullets: [
            {
              label: 'Zero External Server Transmission',
              text: 'No passport, GCC National ID, or Iqama ID photos, MRZ strings, PNRs, or passenger contact details are ever uploaded, transmitted, logged, or stored on external servers.',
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
      eyebrow: 'FlyO2.com — إضافة Chrome وأتمتة المكتب',
      title: 'GDS Pro — أتمتة الجوازات والهوية والإقامة',
      lead: 'تخلّص من أخطاء الإدخال وغرامات ADM. امسح الجوازات والهوية الوطنية والإقامة إلى أوامر أماديوس (1A) وسيبر (1S) محلياً 100% داخل Chrome.',
      heroPrimaryCta: {
        label: 'أضف إلى Chrome — مجاناً',
        href: '/ar/get-started?solution=gds-workflow',
        hasChromeLogo: true,
      },
      heroVisual: {
        image: gdsHeroImg,
        alt: 'ماسح الوثائق في GDS Pro يقرأ جواز السفر السعودي أو الهوية الوطنية الخليجية أو الإقامة ويرسلها إلى أماديوس وسيبر',
        caption: 'مسح فوري للجوازات والهوية الوطنية الخليجية والإقامة وإدراج مباشر في أماديوس وسيبر',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'الأنظمة', value: 'Amadeus (1A) / Sabre (1S)' },
        { label: 'الوثائق', value: 'الجواز والهوية والإقامة' },
        { label: 'الخصوصية', value: 'محلي 100% (دون خوادم)' },
        { label: 'الطابور', value: 'P1–P9 • 5 لغات' },
      ],
      sections: [
        {
          id: 'live-demo',
          title: 'ماسح الوثائق التفاعلي وقائمة العائلة (P1–P9)',
          body: [
            'اسحب أو أفلت أو الصق (Ctrl+V) أو ارفع صور جوازات السفر أو الهوية الوطنية الخليجية أو بطاقة الإقامة مباشرة داخل اللوحة الجانبية الأصلية لمتصفح Chrome أو النافذة العائمة لاستخراج أسماء المسافرين وأرقام الوثائق والجنسية وتاريخ الميلاد والانتهاء خلال ثوانٍ.',
            'أدر حجوزات العائلات والمجموعات حتى 9 مسافرين (P1–P9) في جلسة واحدة مع تنسيق تلقائي لنوع المسافر: بالغ (ADT)، طفل (CHD)، رضيع (INF).',
          ],
          bullets: [
            {
              label: 'قراءة فورية عبر OCR و MRZ',
              text: 'يقرأ المنطقة المقروءة آلياً للجوازات وبطاقات الهوية الوطنية الخليجية والإقامة محلياً مع معاينة واضحة لكل حقل (اللقب / الاسم الأول، رقم الوثيقة، رمز الجنسية ISO، تاريخ الميلاد، الانتهاء).',
            },
            {
              label: 'تنبيهات تحقق ذكية',
              text: 'يكتشف الوثائق المنتهية تلقائياً ويتحقق من حدود عمر الرضيع (INF) قبل إصدار التذكرة.',
            },
            {
              label: 'أوضاع عمل مرنة',
              text: 'أبقِ GDS Pro مثبّتاً في اللوحة الجانبية لمتصفح Chrome بجانب شاشة GDS وواتساب ويب والبريد الإلكتروني، أو بدّل إلى النافذة العائمة المدمجة.',
            },
          ],
        },
        {
          id: 'adm-prevention',
          title: 'تقليل غرامات ADM ورسوم تعديل الأسماء',
          body: [
            'يُعد الإدخال اليدوي تحت ضغط العمل من أبرز أسباب الأخطاء الإملائية في الأسماء وأرقام الجوازات والهويات والإقامة ونقص أسطر التواصل CTCM/CTCE وتعارض أعمار الرضع—ما يؤدي إلى غرامات ADM مكلفة ورسوم إعادة إصدار التذاكر.',
            'يوحّد GDS Pro بيانات المسافرين المستخرجة من جوازات السفر والهوية الوطنية الخليجية والإقامة قبل إدراجها في المحطة:',
          ],
          bullets: [
            {
              label: 'استخراج منظم للاسم ورقم الوثيقة',
              text: 'يلتقط التهجئة وأرقام الوثائق من الجوازات والهوية الوطنية الخليجية والإقامة للمساعدة في تقليل أخطاء النسخ ومشكلات رفض الصعود.',
            },
            {
              label: 'الامتثال لقرار IATA رقم 830d لبيانات التواصل',
              text: 'ينسّق إدخالات جوال المسافر (CTCM) والبريد الإلكتروني (CTCE)—أو رفض الإفصاح (CTCR)—لتفادي غرامات نقص بيانات التواصل.',
            },
            {
              label: 'معاينة الأوامر قبل الإدراج',
              text: 'يتيح للموظف التحقق بصرياً من صيغة NM1 / SR DOCS / 3DOCS الدقيقة بجانب بيانات الجواز أو الهوية الوطنية الخليجية أو الإقامة الممسوحة قبل النقر على إدراج.',
            },
          ],
        },
        {
          id: 'gds-commands',
          title: 'أوامر أماديوس (1A) وسيبر (1S) وبيانات التواصل SSR',
          body: [
            'بدّل بسلاسة بين صيغة أماديوس (1A) وسيبر (1S) بنقرة واحدة—أو دع GDS Pro يكتشف تبويب GDS النشط تلقائياً—لإدراج بيانات الاسم و APIS والتواصل مباشرة في شاشة الحجز.',
            'اختر من أكثر من 110 شركة طيران بشارات مرئية (SV, EK, QR, EY, FZ, TK, LH, BA, SQ إضافة إلى YY لجميع الشركات) أو أدخل أي رمز IATA مكوّن من حرفين.',
          ],
          visual: {
            image: gdsDeskImg,
            alt: 'موظف حجز يستخدم نظام أماديوس مع إضافة GDS Pro وقارئ الجوازات والهوية الوطنية الخليجية والإقامة',
            caption: 'سير عمل فوري لقراءة الجوازات والهوية الخليجية والإقامة وإدراجها في أماديوس',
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
          title: 'بطاقات خط سير PNG مرئية بـ 5 لغات',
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
          title: 'خصوصية ومعالجة محلية 100% وعدم الارتباط الرسمي',
          body: [
            'مصمم خصيصاً لأمن بيانات وكالات السفر: تُعالج جميع صور الجوازات والهوية الوطنية الخليجية والإقامة وحقول MRZ ومقاطع الرحلة محلياً 100% داخل متصفح Google Chrome باستخدام اللوحة الجانبية ومعالجة OCR المعزولة.',
          ],
          bullets: [
            {
              label: 'عدم إرسال أي بيانات لخوادم خارجية',
              text: 'لا يتم رفع أو إرسال أو تسجيل أو تخزين أي صور جوازات أو هوية وطنية خليجية أو إقامة أو نصوص MRZ أو رموز PNR أو أرقام تواصل على خوادم خارجية مطلقاً.',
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
      eyebrow: 'FlyO2.com — Accreditation & BSP Settlement',
      title: 'IATA Setup — GoLite, Standard & Non-IATA',
      lead: 'Complete KSA & GCC onboarding covering MOCI, Tourism, and ZATCA—plus GoLite (EasyPay), Go Standard, Non-IATA, and AMEX-ready IATA accounting.',
      heroVisual: {
        image: iataHeroImg,
        alt: 'IATA accreditation and BSP settlement pathways on dark obsidian backdrop',
        caption: 'GoLite (EasyPay), Go Standard & Non-IATA agency accreditation pathways',
      },
      tocLabel: 'On This Page',
      specs: [
        { label: 'Tracks', value: 'GoLite / Standard / Non-IATA' },
        { label: 'Timeline', value: '7–12 Weeks' },
        { label: 'Licensing', value: 'MOCI / Tourism / ZATCA' },
        { label: 'Gateways', value: 'AMEX & IATA Accounting' },
      ],
      sections: [
        {
          id: 'accreditation-tracks',
          title: 'Accreditation Tracks: GoLite, Go Standard & Non-IATA',
          body: [
            'Choose the right ticketing and settlement model based on your agency stage, working capital preference, and projected monthly airline volume.',
          ],
          cards: [
            {
              badge: 'Pre-Paid BSP',
              title: 'IATA — GoLite',
              description:
                'Ideal for new and growing agencies using IATA EasyPay (pay-as-you-go pre-funded wallet) to issue direct BSP tickets without locking heavy bank guarantees.',
            },
            {
              badge: 'Full Accreditation',
              title: 'IATA — Go Standard',
              description:
                'Full IATA BSP accreditation with standard remittance cycles and financial security, suited for established agencies scaling high-volume ticketing.',
            },
            {
              badge: 'Fast Launch',
              title: 'Non-IATA',
              description:
                'Launch operations rapidly without full IATA accreditation through approved ticketing partners and consolidators while keeping your own customer brand.',
            },
          ],
        },
        {
          id: 'required-documents',
          title: 'Required Documents & Readiness Checklist',
          body: [
            'We audit and organize every required corporate, banking, PCI, and staff-certification file prior to portal submission to minimize rejections and delays.',
          ],
          bullets: [
            {
              label: 'Amadeus Selling Contract (GDS)',
              text: 'Active Amadeus GDS agreement linking your office to airline reservation and ticketing inventory.',
            },
            {
              label: 'Two Certified Agents',
              text: 'At least two qualified travel staff holding recognized airline or GDS ticketing credentials.',
            },
            {
              label: 'Recent GDS Certification (6 Months)',
              text: 'Valid GDS course certificates issued within the last 6 months for qualifying agents.',
            },
            {
              label: 'Endorsement Letter from Training Institution',
              text: 'Official confirmation letter from the accredited training provider verifying agent completion.',
            },
            {
              label: 'PCI DSS Compliance',
              text: 'Security compliance documentation required for agencies handling card-based airline payments.',
            },
            {
              label: 'Tourism License',
              text: 'Valid Travel Agent License issued by the Ministry of Tourism.',
            },
            {
              label: 'Company Shares Information',
              text: 'Articles of Association or shareholder structure showing ownership percentages.',
            },
            {
              label: 'Company C.R. & VAT Certificate',
              text: 'Active Commercial Registration (C.R.) and ZATCA VAT registration certificate.',
            },
            {
              label: 'Bank Information & National Address',
              text: 'Official corporate IBAN/bank letter paired with registered National Address details.',
            },
            {
              label: 'Recent Company Bank Statement',
              text: 'Up-to-date corporate bank statement verifying active operating funds.',
            },
            {
              label: 'Owner National ID',
              text: 'Valid National ID (or authorized signatory identification) matching the Commercial Registration.',
            },
            {
              label: 'Ministry of Commerce Registration',
              text: 'Official Ministry of Commerce registration certificate covering your main office or branch.',
            },
          ],
        },
        {
          id: 'ksa-licensing',
          title: 'KSA Government Licensing & Registrations',
          body: [
            'For agencies launching or expanding in Saudi Arabia, we help map the exact government licensing sequence needed before and alongside your IATA filing.',
          ],
          cards: [
            {
              badge: 'Company Formation',
              title: 'Ministry of Commerce (MOCI)',
              description:
                'Register your company trade name, issue the Commercial Registration (C.R.), and register branch or head-office records.',
            },
            {
              badge: 'Sector License',
              title: 'Ministry of Tourism',
              description:
                'Obtain your official Travel Agent License aligned with Saudi tourism regulations and UNWTO industry standards.',
            },
            {
              badge: 'Tax & Compliance',
              title: 'ZATCA, MISA & Baladiya',
              description:
                'Coordinate Zakat, Tax and Customs Authority (ZATCA) VAT registration, Ministry of Investment (MISA) licensing where applicable, and municipal Baladiya office permits.',
            },
          ],
        },
        {
          id: 'accounting-gateways',
          title: 'Reliable IATA Accounting Systems, AMEX & Payment Gateways',
          body: [
            'Smooth settlement is critical after accreditation. We also connect your agency directly with reliable, IATA-compatible back-office accounting systems built to handle American Express (AMEX) and other card and payment gateways alongside daily BSP reconciliation.',
            'Keep wallet top-ups, card settlements, ticket reissues, refunds, and agency invoicing cleanly synced for your finance team.',
          ],
          bullets: [
            {
              label: 'Direct Partner Introductions',
              text: 'Contacts and referrals to trusted IATA accounting system providers supporting AMEX and multi-gateway payment processing.',
            },
            {
              label: 'BSP & EasyPay Reconciliation',
              text: 'Structured reporting for daily ticket issuance, ADM tracking, refunds, and wallet balance controls.',
            },
            {
              label: 'Payment Gateway Readiness',
              text: 'Alignment with PCI DSS expectations so your booking desk and online checkout stay compliant.',
            },
          ],
          visual: {
            image: iataDashboardImg,
            alt: 'IATA EasyPay and BSP settlement dashboard showing wallet balance and airline ticketing controls',
            caption: 'EasyPay wallet liquidity tracking, AMEX gateway alignment & daily BSP settlement oversight',
          },
        },
        {
          id: 'incentive-contracts',
          title: 'Pairing with Amadeus & Sabre Incentive Contracts',
          body: [
            'Once ticketing is active, FlyO2 helps structure competitive Amadeus and Sabre segment-incentive agreements with clean clawback safeguards and quarterly tier reviews.',
          ],
          visual: {
            image: gdsIncentiveImg,
            alt: 'Global flight segment network growth and airline GDS partnership analytics',
            caption: 'Segment growth modeling & commercial Amadeus / Sabre incentive tiers',
          },
        },
      ],
      ctaHeading: 'Start your IATA Setup & Licensing Onboarding',
      ctaLead:
        'Tell us whether you need GoLite (EasyPay), Go Standard, Non-IATA launch support, or introductions to IATA accounting and AMEX-ready payment partners.',
      ctaButton: 'Start IATA Setup',
      supportButton: 'Email Support@flyO2.com',
    },
    ar: {
      backToHome: 'العودة إلى Flyo2.com',
      eyebrow: 'FlyO2.com — الاعتماد والتراخيص وتسوية BSP',
      title: 'إعداد أياتا — GoLite و Standard و Non-IATA',
      lead: 'تأسيس شامل للتجارة والسياحة وزاتكا، ومسارات GoLite (EasyPay) و Standard و Non-IATA، مع أنظمة محاسبة أياتا تدعم AMEX.',
      heroVisual: {
        image: iataHeroImg,
        alt: 'مسارات اعتماد أياتا وتسوية BSP على خلفية داكنة',
        caption: 'مسارات اعتماد GoLite (EasyPay) و Go Standard و Non-IATA لوكالات السفر',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'المسارات', value: 'GoLite / Standard / Non-IATA' },
        { label: 'المدة', value: '7–12 أسبوعاً' },
        { label: 'التراخيص', value: 'التجارة / السياحة / زاتكا' },
        { label: 'الدفع', value: 'AMEX ومحاسبة أياتا' },
      ],
      sections: [
        {
          id: 'accreditation-tracks',
          title: 'مسارات الاعتماد: GoLite و Go Standard و Non-IATA',
          body: [
            'اختر نموذج الإصدار والتسوية الأنسب لمرحلة وكالتك وتفضيلات رأس المال العامل وحجم مبيعات الطيران الشهري المتوقع.',
          ],
          cards: [
            {
              badge: 'دفع مسبق BSP',
              title: 'IATA — GoLite',
              description:
                'مثالي للوكالات الجديدة والنامية باستخدام محفظة IATA EasyPay مسبقة الدفع لإصدار تذاكر BSP مباشرة دون تجميد ضمانات بنكية ثقيلة.',
            },
            {
              badge: 'اعتماد كامل',
              title: 'IATA — Go Standard',
              description:
                'اعتماد أياتا الكامل مع دورات تسوية BSP التقليدية والضمان المالي، مناسب للوكالات القائمة ذات حجم الإصدار المرتفع.',
            },
            {
              badge: 'إطلاق سريع',
              title: 'Non-IATA',
              description:
                'ابدأ عمليات البيع بسرعة دون اعتماد أياتا كامل عبر شركاء إصدار معتمدين ومجمّعي تذاكر مع الحفاظ على هوية وكالتك.',
            },
          ],
        },
        {
          id: 'required-documents',
          title: 'المستندات المطلوبة وقائمة الجاهزية',
          body: [
            'نراجع ونرتب جميع ملفات الشركة والبنك وامتثال PCI وشهادات الموظفين قبل التقديم على البوابة لتقليل الملاحظات والتأخيرات.',
          ],
          bullets: [
            {
              label: 'عقد مبيعات أماديوس (GDS)',
              text: 'اتفاقية أماديوس فعالة تربط مكتبك بمخزون الحجز وإصدار التذاكر لشركات الطيران.',
            },
            {
              label: 'موظفان معتمدان',
              text: 'توفر موظفي حجز مؤهلين على الأقل يحملون شهادات إصدار تذاكر أو GDS معتمدة.',
            },
            {
              label: 'شهادة GDS حديثة (6 أشهر)',
              text: 'شهادات تدريب GDS سارية وصادرة خلال آخر 6 أشهر للموظفين المؤهلين.',
            },
            {
              label: 'خطاب تأييد من جهة التدريب',
              text: 'خطاب رسمي من المعهد أو المركز التدريبي المعتمد يؤكد إتمام الموظف للتدريب.',
            },
            {
              label: 'امتثال PCI DSS',
              text: 'وثائق الامتثال الأمني المطلوبة للوكالات التي تتعامل مع مدفوعات البطاقات لتذاكر الطيران.',
            },
            {
              label: 'رخصة السياحة',
              text: 'ترخيص وكالة سفر سارٍ صادر من وزارة السياحة.',
            },
            {
              label: 'بيانات حصص الشركة',
              text: 'عقد التأسيس أو هيكل الشركاء الموضح لنسب الملكية.',
            },
            {
              label: 'السجل التجاري وشهادة الضريبة',
              text: 'سجل تجاري سارٍ وشهادة تسجيل ضريبة القيمة المضافة من هيئة الزكاة والضريبة والجمارك.',
            },
            {
              label: 'البيانات البنكية والعنوان الوطني',
              text: 'خطاب رقم الآيبان البنكي الرسمي للشركة مع بيانات العنوان الوطني المسجل.',
            },
            {
              label: 'كشف حساب بنكي حديث للشركة',
              text: 'كشف حساب بنكي تجاري محدث يثبت نشاط الحساب وتوفر الرصيد التشغيلي.',
            },
            {
              label: 'الهوية الوطنية للمالك',
              text: 'هوية وطنية سارية للمالك (أو المفوض بالتوقيع) مطابقة للسجل التجاري.',
            },
            {
              label: 'تسجيل وزارة التجارة',
              text: 'شهادة تسجيل وزارة التجارة للمكتب الرئيسي أو الفرع.',
            },
          ],
        },
        {
          id: 'ksa-licensing',
          title: 'التراخيص والتسجيلات الحكومية في السعودية',
          body: [
            'للوكالات التي تبدأ أو تتوسع داخل المملكة، نساعدك على ترتيب خطوات التراخيص الحكومية المطلوبة قبل وأثناء ملف اعتماد أياتا.',
          ],
          cards: [
            {
              badge: 'تأسيس الشركة',
              title: 'وزارة التجارة (MOCI)',
              description:
                'حجز الاسم التجاري وإصدار السجل التجاري وتسجيل بيانات المكتب الرئيسي أو الفروع.',
            },
            {
              badge: 'ترخيص القطاع',
              title: 'وزارة السياحة',
              description:
                'استخراج رخصة وكالة السفر والسياحة المعتمدة المتوافقة مع الأنظمة السياحية ومعايير منظمة السياحة العالمية.',
            },
            {
              badge: 'الضرائب والتراخيص المساندة',
              title: 'زاتكا، MISA والبلدية',
              description:
                'تنسيق تسجيل هيئة الزكاة والضريبة والجمارك (ZATCA) ووزارة الاستثمار (MISA) عند الحاجة وتصاريح بلدية للمكتب.',
            },
          ],
        },
        {
          id: 'accounting-gateways',
          title: 'أنظمة محاسبة أياتا موثوقة و AMEX وبوابات الدفع',
          body: [
            'لا تنتهي الخدمة عند التفعيل فقط؛ نوصلكم أيضاً مباشرة بمزودي أنظمة محاسبة أياتا موثوقين يدعمون بطاقات American Express (AMEX) وبوابات الدفع الأخرى إلى جانب تسوية BSP اليومية.',
            'حافظ على مطابقة شحن المحفظة ومدفوعات البطاقات وإعادة الإصدار والاستردادات والفواتير بدقة لفريقك المالي.',
          ],
          bullets: [
            {
              label: 'تواصل مباشر مع شركاء موثوقين',
              text: 'إحالات وربط مباشر مع أنظمة محاسبة متوافقة مع أياتا وتدعم AMEX ومختلف بوابات الدفع.',
            },
            {
              label: 'مطابقة BSP و EasyPay',
              text: 'تقارير منظمة للإصدار اليومي ومتابعة ADM والاستردادات وضبط رصيد المحفظة.',
            },
            {
              label: 'جاهزية بوابات الدفع',
              text: 'مواءمة مع متطلبات PCI DSS لضمان بقاء مكتب الحجز والموقع الإلكتروني متوافقين أمنياً.',
            },
          ],
          visual: {
            image: iataDashboardImg,
            alt: 'لوحة متابعة رصيد محفظة IATA EasyPay وتسويات تذاكر BSP',
            caption: 'مراقبة رصيد محفظة EasyPay ومواءمة AMEX وتقارير التسوية اليومية',
          },
        },
        {
          id: 'incentive-contracts',
          title: 'الربط مع عقود حوافز أماديوس وسيبر',
          body: [
            'بمجرد تفعيل الإصدار، نساعدك على هيكلة عقود حوافز مقاطع تنافسية مع أماديوس وسيبر وحماية الشرائح الإنتاجية ربع السنوية.',
          ],
          visual: {
            image: gdsIncentiveImg,
            alt: 'تحليلات نمو مقاطع السفر واتفاقيات الحوافز التجارية مع أماديوس وسيبر',
            caption: 'هيكلة شرائح الحوافز التجارية وتعظيم عوائد المقاطع',
          },
        },
      ],
      ctaHeading: 'ابدأ إعداد أياتا والتراخيص لوكالتك',
      ctaLead:
        'أخبرنا إن كنت تحتاج إلى GoLite (EasyPay) أو Go Standard أو Non-IATA أو ربط مباشر بأنظمة محاسبة أياتا الداعمة لـ AMEX وبوابات الدفع.',
      ctaButton: 'بدء إعداد أياتا',
      supportButton: 'مراسلة Support@flyO2.com',
    },
  },
  'digital-marketing': {
    en: {
      backToHome: 'Back to Flyo2.com',
      eyebrow: 'FlyO2.com — Travel Growth & Acquisition',
      title: 'Digital Marketing for Travel Agencies & OTAs',
      lead: 'Drive high-intent travelers to your booking engine with bilingual search ads, metasearch feeds, social funnels, and seasonal promotions.',
      heroPrimaryCta: {
        label: 'Book a Growth Strategy Call',
        href: '/get-started?solution=digital-marketing',
      },
      heroVisual: {
        image: marketingHeroImg,
        alt: 'GCC travel digital marketing strategist reviewing search and booking analytics in Riyadh',
        caption: 'Data-driven travel acquisition campaigns managed from KSA & UAE',
      },
      tocLabel: 'On This Page',
      specs: [
        { label: 'Focus', value: 'Flights, Hotels & Packages' },
        { label: 'Languages', value: 'Arabic & English' },
        { label: 'Channels', value: 'Search, Meta & Social' },
        { label: 'Tracking', value: 'Bookings & ROAS' },
      ],
      sections: [
        {
          id: 'search-seo',
          title: 'High-Intent Search Ads & Travel SEO',
          body: [
            'Capture travelers at the exact moment they search for flights, Umrah/Hajj packages, weekend getaways, or international hotels—without wasting ad spend on broad, low-converting keywords.',
            'We build route-specific Google Search campaigns and multilingual SEO landing pages tailored to your highest-margin destinations.',
          ],
          bullets: [
            {
              label: 'Route & Destination Paid Search',
              text: 'Targeted Arabic and English Google Ads structured around high-converting city pairs, seasonal holidays, and corporate travel routes.',
            },
            {
              label: 'Travel SEO & Route Landing Pages',
              text: 'Search-optimized destination and airline pages designed to build long-term organic traffic to your OTA domain.',
            },
            {
              label: 'Negative Keyword & Margin Protection',
              text: 'Smart bidding rules focused on profitable routes and minimum basket values rather than low-margin clicks.',
            },
          ],
        },
        {
          id: 'metasearch-feeds',
          title: 'Metasearch & Fare-Comparison Feeds',
          body: [
            "Put your OTA's live fares directly in front of comparison shoppers on leading flight and hotel metasearch platforms—turning price-conscious searchers into direct bookings on your website.",
            'We prepare, validate, and optimize your live fare feeds so your brand competes effectively against larger regional and global OTAs.',
          ],
          bullets: [
            {
              label: 'Automated Fare & Availability Feeds',
              text: 'Clean, fast API/XML price feeds engineered for high price-accuracy scores and minimal redirect drop-off.',
            },
            {
              label: 'Bid & Route Placement Strategy',
              text: 'Focused visibility on city pairs and cabin classes where your agency holds strong negotiated or private fares.',
            },
            {
              label: 'Direct Booking Retention',
              text: "Seamless deep-linking straight into your OTA's checkout screen with pre-filled flight/hotel selections.",
            },
          ],
        },
        {
          id: 'social-campaigns',
          title: 'Bilingual Social Media & Seasonal Campaigns',
          body: [
            'Turn Instagram, Snapchat, TikTok, and WhatsApp into active booking channels for holiday packages, family trips, and flash airfare deals.',
            'Our creative team produces culturally resonant Arabic and English visuals and copy built around GCC travel calendars, school holidays, and peak booking windows.',
          ],
          visual: {
            image: marketingRoiImg,
            alt: 'FlyO2.com campaign analytics dashboard displaying Riyadh to Jeddah flight conversion ROI',
            caption: 'FlyO2.com route-level attribution tracking cost per booking & ROAS',
          },
          bullets: [
            {
              label: 'Full-Funnel Paid Social Campaigns',
              text: 'Eye-catching carousel ads, short-form destination reels, and retargeting ads for travelers who searched on your site without completing payment.',
            },
            {
              label: 'WhatsApp Click-to-Chat & Broadcast Flows',
              text: 'Direct-to-agent WhatsApp funnels for high-ticket family packages, visas, and custom itineraries—bridging online leads with your counter team.',
            },
            {
              label: 'Seasonal & Holiday Playbooks',
              text: 'Pre-planned campaign launches for Eid breaks, summer vacations, Ramadan/Umrah travel, and National Day getaways.',
            },
          ],
        },
        {
          id: 'conversion-analytics',
          title: 'Conversion Optimization & Booking Analytics',
          body: [
            'Clicks mean nothing unless they convert into paid PNRs and confirmed hotel vouchers. We track every step from first ad impression to completed payment gateway checkout.',
            'You receive transparent, booking-level reporting showing exactly which campaigns, routes, and channels generate real revenue.',
          ],
          bullets: [
            {
              label: 'Checkout Funnel & Drop-Off Optimization',
              text: 'Continuous improvements to search speed, fare-rule clarity, mobile UX, and Mada/Apple Pay checkout conversion rates.',
            },
            {
              label: 'End-to-End Conversion Tracking',
              text: 'Server-side and pixel attribution tied directly to confirmed bookings, total gross booking value (GBV), and return on ad spend (ROAS).',
            },
            {
              label: 'Monthly Growth & Route Reviews',
              text: 'Actionable performance dashboards and strategy sessions to scale winning routes and cut underperforming spend.',
            },
          ],
        },
      ],
      ctaHeading: 'Ready to Scale Your Online Travel Bookings?',
      ctaLead:
        'Pair your FlyO2 booking engine with specialized travel marketing that turns searchers into repeat travelers.',
      ctaButton: 'Request a Custom Growth Plan',
      supportButton: 'Email Support@flyO2.com',
    },
    ar: {
      backToHome: 'العودة إلى Flyo2.com',
      eyebrow: 'FlyO2.com — نمو السفر واستقطاب العملاء',
      title: 'التسويق الرقمي لوكالات السفر ومواقع الحجز',
      lead: 'اجذب المسافرين الجاهزين للحجز عبر إعلانات قوقل بالعربي والإنجليزي، ومنصات مقارنة الأسعار، وحملات السوشيال ميديا والعروض الموسمية.',
      heroPrimaryCta: {
        label: 'احجز مكالمة استراتيجية النمو',
        href: '/ar/get-started?solution=digital-marketing',
      },
      heroVisual: {
        image: marketingHeroImg,
        alt: 'خبير تسويق رقمي خليجي يراجع تحليلات حملات الطيران والسفر في الرياض',
        caption: 'إدارة حملات الاستحواذ والنمو السياحي عبر مكاتبنا في السعودية والإمارات',
      },
      tocLabel: 'محتويات الصفحة',
      specs: [
        { label: 'التركيز', value: 'طيران وفنادق وباقات' },
        { label: 'اللغات', value: 'العربية والإنجليزية' },
        { label: 'القنوات', value: 'بحث ومقارنة أسعار وتواصل' },
        { label: 'التتبع', value: 'الحجوزات والعائد ROAS' },
      ],
      sections: [
        {
          id: 'search-seo',
          title: 'إعلانات البحث عالية النية وتحسين محركات البحث للسفر',
          body: [
            'استقطب المسافرين في اللحظة الدقيقة التي يبحثون فيها عن الرحلات أو باقات العمرة والحج أو رحلات نهاية الأسبوع أو الفنادق الدولية—دون إهدار الميزانية على كلمات عامة ضعيفة التحويل.',
            'نبني حملات Google Search مخصصة لكل مسار وصفحات هبوط متعددة اللغات تستهدف الوجهات الأعلى ربحية.',
          ],
          bullets: [
            {
              label: 'إعلانات بحث مدفوعة حسب المسار والوجهة',
              text: 'حملات Google Ads مستهدفة بالعربية والإنجليزية حول خطوط المدن عالية التحويل وإجازات المواسم ورحلات الشركات.',
            },
            {
              label: 'تحسين SEO وصفحات هبوط المسارات',
              text: 'صفحات وجهات وشركات طيران محسّنة لمحركات البحث لبناء زيارات مجانية مستدامة لنطاق موقعك.',
            },
            {
              label: 'حماية الهامش والكلمات السلبية',
              text: 'قواعد عروض أسعار ذكية تركز على المسارات المربحة وقيمة السلة الدنيا بدلاً من النقرات منخفضة العائد.',
            },
          ],
        },
        {
          id: 'metasearch-feeds',
          title: 'منصات مقارنة الأسعار (Metasearch) وتغذية العروض',
          body: [
            'اعرض أسعار موقعك الحية مباشرة أمام الباحثين في أبرز منصات مقارنة أسعار الطيران والفنادق—لتحويل المتسوقين إلى حجوزات مباشرة على موقعك.',
            'نجهز ونتحقق ونحسّن ملفات تغذية الأسعار الحية لتنافس علامتك بفاعلية أمام كبرى منصات OTA الإقليمية والعالمية.',
          ],
          bullets: [
            {
              label: 'تغذية آلية للأسعار والتوفر',
              text: 'ملفات API/XML سريعة ودقيقة مصممة لتحقيق أعلى دقة أسعار وتقليل فقدان الزوار عند التحويل.',
            },
            {
              label: 'استراتيجية المزايدة وترتيب المسارات',
              text: 'تركيز الظهور على خطوط السفر ودرجات الحجز التي تمتلك فيها وكالتك أسعاراً خاصة أو متفاوضاً عليها.',
            },
            {
              label: 'الحفاظ على الحجز المباشر',
              text: 'روابط عميقة تنقل المسافر مباشرة إلى صفحة الدفع في موقعك مع بيانات الرحلة أو الفندق محددة مسبقاً.',
            },
          ],
        },
        {
          id: 'social-campaigns',
          title: 'حملات التواصل الاجتماعي ثنائية اللغة والمواسم',
          body: [
            'حوّل إنستغرام وسناب شات وتيك توك وواتساب إلى قنوات حجز نشطة للباقات السياحية والرحلات العائلية وعروض التذاكر السريعة.',
            'يبتكر فريقنا تصاميم ونصوصاً عربية وإنجليزية ملائمة لثقافة السوق وتقويم السفر الخليجي وإجازات المدارس ومواسم الذروة.',
          ],
          visual: {
            image: marketingRoiImg,
            alt: 'لوحة تحليلات حملات FlyO2.com تعرض عائد الإعلانات لحجوزات الرياض إلى جدة',
            caption: 'متابعة دقيقة لتكلفة كل حجز والعائد على الإنفاق الإعلاني عبر FlyO2.com',
          },
          bullets: [
            {
              label: 'حملات تواصل اجتماعي متكاملة',
              text: 'إعلانات كاروسيل جذابة ومقاطع ريلز قصيرة للوجهات وإعادة استهداف للزوار الذين بحثوا في موقعك ولم يكملوا الدفع.',
            },
            {
              label: 'مسارات واتساب Click-to-Chat',
              text: 'ربط مباشر مع فريق المبيعات للباقات العائلية عالية القيمة والتأشيرات وخطط السفر المخصصة.',
            },
            {
              label: 'خطط المواسم والأعياد',
              text: 'إطلاقات حملات مخططة مسبقاً لإجازات الأعياد والعطلة الصيفية ورمضان والعمرة واليوم الوطني.',
            },
          ],
        },
        {
          id: 'conversion-analytics',
          title: 'تحسين معدل التحويل وتحليلات الحجوزات',
          body: [
            'لا قيمة للنقرات ما لم تتحول إلى حجوزات PNR مدفوعة وقسائم فنادق مؤكدة. نتتبع كل خطوة من أول ظهور للإعلان حتى إتمام الدفع.',
            'تحصل على تقارير شفافة على مستوى الحجز توضح بدقة الحملات والمسارات والقنوات التي تحقق إيرادات فعلية.',
          ],
          bullets: [
            {
              label: 'تحسين مسار الدفع وتقليل التسرب',
              text: 'تحسينات مستمرة لسرعة البحث ووضوح شروط الأسعار وتجربة الجوال ونسب إتمام الدفع عبر مدى و Apple Pay.',
            },
            {
              label: 'تتبع التحويلات من البداية للنهاية',
              text: 'ربط التحليلات من جهة الخادم والبكسل مباشرة بالحجوزات المؤكدة وإجمالي قيمة الحجز (GBV) والعائد على الإنفاق (ROAS).',
            },
            {
              label: 'مراجعات شهرية للنمو والمسارات',
              text: 'لوحات أداء واضحة وجلسات استراتيجية لتوسيع المسارات الرابحة وخفض الإنفاق ضعيف الأداء.',
            },
          ],
        },
      ],
      ctaHeading: 'هل أنت مستعد لتنمية حجوزات السفر عبر الإنترنت؟',
      ctaLead:
        'اجمع محرك الحجز من FlyO2 مع تسويق سياحي متخصص يحوّل الباحثين إلى عملاء دائمين.',
      ctaButton: 'اطلب خطة نمو مخصصة',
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
  const heroRowRef = useRef<HTMLDivElement>(null)
  const heroTopRef = useRef<HTMLDivElement>(null)
  const heroSpecsRef = useRef<HTMLDivElement>(null)
  const [heroImageWidth, setHeroImageWidth] = useState<number | null>(null)

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar-SA' : 'en'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [isAr])

  useEffect(() => {
    const row = heroRowRef.current
    const topEl = heroTopRef.current
    const specsEl = heroSpecsRef.current
    if (!row || !topEl || !specsEl) return

    const HERO_IMAGE_RATIO = 1376 / 768
    let rafId = 0

    const syncHeroColumns = () => {
      if (window.innerWidth < 1024) {
        setHeroImageWidth((prev) => (prev === null ? prev : null))
        return
      }

      const rowStyle = window.getComputedStyle(row)
      const gap = Number.parseFloat(rowStyle.columnGap) || 32
      const availableW = row.getBoundingClientRect().width - gap
      if (availableW <= 0) return

      const minGap = 16
      const contentH =
        topEl.getBoundingClientRect().height + minGap + specsEl.getBoundingClientRect().height

      const exactRightW = (contentH - 2) * HERO_IMAGE_RATIO + 2
      const minRightW = availableW * 0.45
      const maxRightW = availableW * (window.innerWidth >= 1280 ? 0.58 : 0.56)
      const clampedRightW = Math.round(Math.min(maxRightW, Math.max(minRightW, exactRightW)))

      setHeroImageWidth((prev) => {
        if (prev !== null && Math.abs(prev - clampedRightW) <= 1) return prev
        return clampedRightW
      })
    }

    const scheduleSync = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(syncHeroColumns)
    }

    scheduleSync()

    const ro = new ResizeObserver(scheduleSync)
    ro.observe(row)
    ro.observe(topEl)
    ro.observe(specsEl)
    window.addEventListener('resize', scheduleSync)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('resize', scheduleSync)
    }
  }, [slug, locale])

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
      lang={isAr ? 'ar-SA' : 'en'}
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

      <main className="mx-auto w-full max-w-[1680px] flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-6 xl:px-12">
        <Link
          href={basePath || '/'}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-[#38BDF8]"
        >
          <ArrowLeft className={`size-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{copy.backToHome}</span>
        </Link>

        <div
          ref={heroRowRef}
          style={
            heroImageWidth
              ? { gridTemplateColumns: `minmax(0, 1fr) ${heroImageWidth}px` }
              : undefined
          }
          className="mt-3 grid gap-6 border-b border-white/[0.08] pb-6 sm:mt-4 sm:gap-8 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-stretch lg:gap-8 xl:gap-10"
        >
          <div className="flex min-w-0 flex-col justify-between gap-4">
            <div ref={heroTopRef}>
              <p className="text-xs font-semibold uppercase leading-none tracking-[0.14em] text-[#38BDF8] rtl:normal-case rtl:tracking-normal">
                {copy.eyebrow}
              </p>
              <h1 className="mt-2 text-balance text-[1.6rem] font-bold leading-[1.12] tracking-tight text-white sm:text-3xl lg:text-[1.85rem] xl:text-[2.2rem] 2xl:text-[2.45rem]">
                {copy.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[14.5px] xl:text-[15px]">
                {copy.lead}
              </p>

              {(copy.heroPrimaryCta || copy.heroSecondaryCta) && (
                <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                  {copy.heroPrimaryCta && (
                    <Link
                      href={copy.heroPrimaryCta.href}
                      className="inline-flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-5 text-sm font-bold text-[#05070A] shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.02] sm:w-auto"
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
            </div>

            <div
              ref={heroSpecsRef}
              className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0D1320]/90 via-[#080C14]/95 to-[#060910]/95 shadow-[0_14px_38px_rgba(0,0,0,0.45)] backdrop-blur-md"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/55 to-transparent"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {copy.specs.map((spec, idx) => {
                  const SpecIcon = solutionSpecIcons[slug][idx] ?? Layers
                  const isViolet = idx % 2 === 1
                  return (
                    <div
                      key={spec.label}
                      className={`group flex items-center gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-white/[0.025] sm:px-4 sm:py-3 xl:gap-3 xl:px-4 xl:py-3.5 ${
                        idx < copy.specs.length - 1 ? 'border-b border-white/[0.07]' : ''
                      } ${
                        idx === 2 ? 'sm:border-b-0' : ''
                      } ${idx % 2 === 0 ? 'sm:border-e sm:border-white/[0.07]' : ''}`}
                    >
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-xl border xl:size-9 ${
                          isViolet
                            ? 'border-violet-400/25 bg-violet-500/10 text-violet-300'
                            : 'border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]'
                        }`}
                      >
                        <SpecIcon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1 text-start">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 rtl:normal-case rtl:tracking-normal">
                          {spec.label}
                        </p>
                        {spec.hasChromeLogo ? (
                          <div className="mt-0.5 flex items-center gap-1.5 font-display text-[13px] font-semibold leading-snug tracking-tight text-white xl:text-[13.5px]">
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
                          <p className="mt-0.5 font-display text-[13px] font-semibold leading-snug tracking-tight text-white xl:text-[13.5px]">
                            {spec.value}
                          </p>
                        )}
                        {spec.detail && (
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                            {spec.detail}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <figure className="relative w-full self-start overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060910] shadow-2xl shadow-sky-950/30">
            <Image
              src={copy.heroVisual.image}
              alt={copy.heroVisual.alt}
              width={1376}
              height={768}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="block h-auto w-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060910]/45 via-transparent to-transparent"
            />
            {slug === 'gds-pro' && (
              <div
                dir="ltr"
                className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-[#05070A]/80 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md"
              >
                <Image
                  src="/assets/gds-pro-logo.png"
                  alt="GDS Pro logo"
                  width={24}
                  height={24}
                  referrerPolicy="no-referrer"
                  className="size-6 shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(124,58,237,0.5)]"
                />
                <span className="font-display text-sm font-bold tracking-tight text-white">
                  GDS Pro
                </span>
              </div>
            )}
            <div className="pointer-events-none absolute bottom-3 end-3 z-10 rounded-xl border border-[#38BDF8]/30 bg-[#05070A]/80 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md">
              <Flyo2Logo variant="dark" size="sm" />
            </div>
          </figure>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-12">
          <aside className="hidden lg:block">
            <nav aria-label="Page sections" className="sticky top-24 space-y-2.5 text-sm">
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

          <div className="w-full min-w-0 space-y-10">
            {copy.sections.map((section) => {
              const isLiveDemo = section.id === 'live-demo' && slug === 'gds-pro'
              const hasSideVisual = Boolean(section.visual) || isLiveDemo
              const useTwoColBullets =
                !hasSideVisual && Boolean(section.bullets && section.bullets.length >= 6)

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 border-b border-white/[0.08] pb-10 last:border-b-0"
                >
                  {hasSideVisual ? (
                    <div
                      className={`grid gap-6 lg:gap-8 xl:gap-10 ${
                        isLiveDemo
                          ? 'lg:grid-cols-12 lg:items-center'
                          : 'lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center'
                      }`}
                    >
                      <div
                        className={
                          isLiveDemo
                            ? 'min-w-0 lg:col-span-5'
                            : 'flex min-w-0 flex-col justify-center'
                        }
                      >
                        <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {section.title}
                        </h2>
                        <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                          {section.body.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>

                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="mt-4 space-y-2.5 rounded-lg border border-white/[0.08] bg-[#0A0E14]/85 px-4 py-3.5">
                            {section.bullets.map((bullet) => {
                              const key =
                                typeof bullet === 'string'
                                  ? bullet
                                  : `${bullet.label}-${bullet.text}`
                              return (
                                <li
                                  key={key}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 size-4 shrink-0 text-[#38BDF8]"
                                    aria-hidden="true"
                                  />
                                  {typeof bullet === 'string' ? (
                                    <span>{bullet}</span>
                                  ) : (
                                    <span>
                                      {bullet.label && (
                                        <strong className="font-semibold text-white">
                                          {bullet.label}:{' '}
                                        </strong>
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
                            <strong className="font-semibold text-[#38BDF8]">
                              {section.note.label}:{' '}
                            </strong>
                            {section.note.text}
                          </div>
                        )}
                      </div>

                      <div className={isLiveDemo ? 'min-w-0 lg:col-span-7' : 'min-w-0'}>
                        {isLiveDemo ? (
                          <Flyo2GdsProShowcase locale={locale} />
                        ) : (
                          section.visual && (
                            <figure className="relative w-full overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0A0E14] shadow-xl shadow-sky-950/20">
                              <Image
                                src={section.visual.image}
                                alt={section.visual.alt}
                                width={1376}
                                height={768}
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                referrerPolicy="no-referrer"
                                className="block h-auto w-full"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0E14]/35 via-transparent to-transparent"
                              />
                            </figure>
                          )
                        )}
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {section.title}
                      </h2>
                      <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                        {section.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>

                      {section.cards && section.cards.length > 0 && (
                        <div className="mt-5 grid gap-4 sm:grid-cols-3">
                          {section.cards.map((card) => (
                            <div
                              key={card.title}
                              className="flex flex-col rounded-xl border border-white/[0.1] bg-[#0A0E14]/90 p-5 transition-colors hover:border-[#38BDF8]/35"
                            >
                              {card.badge && (
                                <span className="mb-2 inline-flex w-fit rounded-md border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#38BDF8] rtl:normal-case rtl:tracking-normal">
                                  {card.badge}
                                </span>
                              )}
                              <h3 className="font-display text-sm font-bold text-white sm:text-[15px]">
                                {card.title}
                              </h3>
                              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                                {card.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {section.bullets && section.bullets.length > 0 && (
                        <ul
                          className={`mt-4 rounded-lg border border-white/[0.08] bg-[#0A0E14]/85 px-4 py-4 sm:px-5 ${
                            useTwoColBullets
                              ? 'grid gap-3 md:grid-cols-2 md:gap-x-8 md:gap-y-3'
                              : 'space-y-2.5'
                          }`}
                        >
                          {section.bullets.map((bullet) => {
                            const key =
                              typeof bullet === 'string'
                                ? bullet
                                : `${bullet.label}-${bullet.text}`
                            return (
                              <li
                                key={key}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                              >
                                <CheckCircle2
                                  className="mt-0.5 size-4 shrink-0 text-[#38BDF8]"
                                  aria-hidden="true"
                                />
                                {typeof bullet === 'string' ? (
                                  <span>{bullet}</span>
                                ) : (
                                  <span>
                                    {bullet.label && (
                                      <strong className="font-semibold text-white">
                                        {bullet.label}:{' '}
                                      </strong>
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
                          <strong className="font-semibold text-[#38BDF8]">
                            {section.note.label}:{' '}
                          </strong>
                          {section.note.text}
                        </div>
                      )}
                    </>
                  )}
                </section>
              )
            })}

            {/* Conversion CTA */}
            <div className="rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#0F172A]/80 via-[#090D18]/90 to-[#060911]/95 px-6 py-8 text-center sm:px-8 sm:py-10">
              <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight text-white">
                {copy.ctaHeading}
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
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
                {copy.secondaryCta ? (
                  <Link
                    href={copy.secondaryCta.href}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 text-sm font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/45 hover:text-white sm:w-auto"
                  >
                    <span>{copy.secondaryCta.label}</span>
                  </Link>
                ) : (
                  <a
                    href="mailto:Support@flyO2.com"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-5 text-sm font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/45 hover:text-white sm:w-auto"
                  >
                    <Mail className="size-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>{copy.supportButton}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Flyo2OxygenFooter isAr={isAr} inquirySolution={solutionId} />
    </div>
  )
}
