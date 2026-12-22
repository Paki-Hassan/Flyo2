'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronDown, HelpCircle, Mail, MessageCircle } from 'lucide-react'
import { type Flyo2Locale } from './flyo2-data'
import { Flyo2Header } from './flyo2-header'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

type FaqCategory = 'all' | 'gds-pro' | 'ota' | 'iata' | 'marketing'

interface FaqItem {
  id: string
  category: Exclude<FaqCategory, 'all'>
  question: string
  answer: string
}

const faqCopy: Record<
  Flyo2Locale,
  {
    backToHome: string
    badge: string
    title: string
    lead: string
    categories: Array<{ id: FaqCategory; label: string }>
    items: FaqItem[]
    ctaTitle: string
    ctaLead: string
    ctaPrimary: string
    whatsappLabel: string
  }
> = {
  en: {
    backToHome: 'Back to Flyo2.com',
    badge: 'FlyO2.com - Help Center',
    title: 'Frequently Asked Questions',
    lead: 'Clear answers on GDS Pro Google Chrome Extension, custom OTA websites, IATA EasyPay onboarding, and digital marketing for travel agencies.',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'gds-pro', label: 'GDS Pro' },
      { id: 'ota', label: 'OTA Website' },
      { id: 'iata', label: 'IATA Setup' },
      { id: 'marketing', label: 'Digital Marketing' },
    ],
    items: [
      {
        id: 'gds-privacy',
        category: 'gds-pro',
        question: 'Does GDS Pro upload passport, GCC National ID, or Iqama ID photos to external servers?',
        answer:
          'No. GDS Pro processes all passport, GCC National ID, and Iqama ID OCR scans, passenger details, and itinerary text 100% locally inside your Google Chrome browser using isolated offscreen documents. Only non-sensitive preferences (theme, default agency AP contact line, and uploaded agency logo) are saved locally via chrome.storage.local.',
      },
      {
        id: 'gds-ocr-verification',
        category: 'gds-pro',
        question: 'Who is responsible for verifying OCR-extracted data before entering it into the GDS?',
        answer:
          'OCR extracts data automatically from passports, GCC National IDs, and Iqama IDs, but travel agents must review and verify every field (names, document numbers, dates of birth, and expiry dates) before inserting it into the GDS or issuing tickets. Travel agents are solely responsible in case of any name mismatch or mistake; FlyO2.com is not liable to travel agents or airlines.',
      },
      {
        id: 'gds-terminals',
        category: 'gds-pro',
        question: 'Which GDS terminals and commands does GDS Pro support?',
        answer:
          'GDS Pro supports both Amadeus (1A) and Sabre (1S) web terminals. It can auto-detect your active tab and insert formatted Name, APIS (SR DOCS / 3DOCS), and Contact (SR CTCM / SR CTCE / 3CTCM / 3CTCE) commands, along with managing family and group queues (P1–P9) for Adult (ADT), Child (CHD), and Infant (INF) passengers.',
      },
      {
        id: 'gds-cards',
        category: 'gds-pro',
        question: 'Which languages and themes are available for itinerary cards?',
        answer:
          'You can paste flight segments and generate shareable PNG itinerary cards (with or without PNR) in Light, Dark, or Green themes across 5 languages: English, Arabic, Urdu, Malayalam, and Bengali, with optional agency logo branding and 110+ airline contact presets.',
      },
      {
        id: 'gds-affiliation',
        category: 'gds-pro',
        question: 'Is GDS Pro officially affiliated with Amadeus or Sabre?',
        answer:
          'No. GDS Pro is an independent productivity Google Chrome Extension compatible with Amadeus and Sabre web terminals and is not affiliated with or endorsed by Amadeus IT Group or Sabre Corporation.',
      },
      {
        id: 'ota-timeline',
        category: 'ota',
        question: 'How long does it take to launch a custom OTA website on our domain?',
        answer:
          'A branded OTA storefront with live flight and hotel search, multi-currency checkout (SAR, AED, USD, EUR, GBP), English & Arabic (RTL) support, and automated ticketing typically launches in 3 to 5 weeks once supplier credentials are ready.',
      },
      {
        id: 'ota-suppliers',
        category: 'ota',
        question: 'Which GDS networks, NDC feeds, and payment gateways do you integrate?',
        answer:
          'We integrate directly with Amadeus, Sabre, and Travelport alongside modern airline NDC feeds, hotel wholesalers, and ground transfer suppliers. Checkout supports regional payment options including Mada, Visa, Mastercard, and Apple Pay through PCI-DSS compliant gateways.',
      },
      {
        id: 'iata-guarantee',
        category: 'iata',
        question: 'Do we need a large bank guarantee to activate IATA EasyPay?',
        answer:
          'No. IATA EasyPay uses a pre-funded pay-as-you-go wallet, enabling accredited agencies to issue BSP tickets directly without tying up substantial capital inside multi-month bank guarantees.',
      },
      {
        id: 'iata-window',
        category: 'iata',
        question: 'How long does IATA EasyPay onboarding and verification take?',
        answer:
          'Guided eligibility checks, corporate document preparation, and IATA Customer Portal filing typically take 7 to 12 weeks depending on your operating jurisdiction and document readiness.',
      },
      {
        id: 'marketing-scope',
        category: 'marketing',
        question: 'What digital marketing services do you offer for travel agencies?',
        answer:
          'We manage bilingual Arabic and English Google Search ads for high-intent flight routes, Instagram/Snapchat/TikTok/Meta campaigns for Umrah and holiday packages, local SEO destination pages, and transparent cost-per-booking (ROAS) reporting across KSA, UAE, and the GCC.',
      },
    ],
    ctaTitle: 'Still have a question?',
    ctaLead:
      'Reach our team directly by email or WhatsApp, or submit a consultation brief for your agency.',
    ctaPrimary: 'Contact Us',
    whatsappLabel: 'WhatsApp +966599107939',
  },
  ar: {
    backToHome: 'العودة إلى Flyo2.com',
    badge: 'FlyO2.com - مركز المساعدة',
    title: 'الأسئلة الشائعة',
    lead: 'إجابات واضحة حول إضافة GDS Pro لمتصفح Google Chrome، ومواقع OTA المخصصة، وتفعيل IATA EasyPay، والتسويق الرقمي لوكالات السفر.',
    categories: [
      { id: 'all', label: 'الكل' },
      { id: 'gds-pro', label: 'GDS Pro' },
      { id: 'ota', label: 'موقع OTA' },
      { id: 'iata', label: 'إعداد أياتا' },
      { id: 'marketing', label: 'التسويق الرقمي' },
    ],
    items: [
      {
        id: 'gds-privacy',
        category: 'gds-pro',
        question: 'هل تقوم إضافة GDS Pro برفع صور الجوازات أو الهوية الخليجية أو الإقامة إلى خوادم خارجية؟',
        answer:
          'لا. تعالج إضافة GDS Pro جميع عمليات مسح OCR لجوازات السفر والهوية الوطنية الخليجية وبطاقة الإقامة وبيانات المسافرين ونصوص الرحلات محلياً بنسبة 100% داخل متصفح Google Chrome عبر مستندات معزولة (offscreen). تُحفظ فقط التفضيلات غير الحساسة (المظهر، سطر AP الافتراضي للوكالة، والشعار المرفوع) محلياً عبر chrome.storage.local.',
      },
      {
        id: 'gds-ocr-verification',
        category: 'gds-pro',
        question: 'من يتحمل مسؤولية التحقق من البيانات المستخرجة عبر OCR قبل إدخالها في GDS؟',
        answer:
          'تستخرج تقنية OCR البيانات تلقائياً من جوازات السفر والهوية الوطنية الخليجية وبطاقة الإقامة، ويجب على موظفي السفر مراجعة والتحقق من جميع الحقول (الأسماء، أرقام الوثائق، تواريخ الميلاد، وتواريخ الانتهاء) قبل إدراجها في نظام GDS أو إصدار التذاكر. تتحمل وكالة السفر وموظفوها وحدهم المسؤولية في حال وجود أي اختلاف في الاسم أو خطأ، ولا تتحمل FlyO2.com أي مسؤولية تجاه وكالات السفر أو شركات الطيران.',
      },
      {
        id: 'gds-terminals',
        category: 'gds-pro',
        question: 'ما هي أنظمة GDS والأوامر التي تدعمها إضافة GDS Pro؟',
        answer:
          'تدعم إضافة GDS Pro كلاً من محطات أماديوس (1A) وسيبر (1S) عبر الويب، ويمكنها اكتشاف التبويب النشط تلقائياً وإدراج أوامر الاسم وبيانات APIS (SR DOCS / 3DOCS) وبيانات التواصل (SR CTCM / SR CTCE / 3CTCM / 3CTCE)، مع إدارة قوائم العائلة والمجموعات (P1–P9) للبالغين (ADT) والأطفال (CHD) والرضع (INF).',
      },
      {
        id: 'gds-cards',
        category: 'gds-pro',
        question: 'ما هي اللغات والثيمات المتوفرة لبطاقات خط السير؟',
        answer:
          'يمكنك لصق مقاطع الرحلة وتوليد بطاقات خط سير بصيغة PNG قابلة للمشاركة (مع أو بدون PNR) بثلاثة ثيمات (فاتح، داكن، وأخضر) عبر 5 لغات: الإنجليزية والعربية والأردو والمالايالامية والبنغالية، مع شعار وكالتك وقائمة تضم أكثر من 110 شركة طيران.',
      },
      {
        id: 'gds-affiliation',
        category: 'gds-pro',
        question: 'هل ترتبط إضافة GDS Pro رسمياً بشركة Amadeus أو Sabre؟',
        answer:
          'لا. إضافة GDS Pro هي أداة إنتاجية مستقلة لمتصفح Google Chrome متوافقة مع محطات أماديوس وسيبر عبر الويب، وليست تابعة أو معتمدة من قبل Amadeus IT Group أو Sabre Corporation.',
      },
      {
        id: 'ota-timeline',
        category: 'ota',
        question: 'كم يستغرق إطلاق موقع OTA مخصص على نطاق وكالتنا؟',
        answer:
          'عادةً ما يتم إطلاق بوابة الحجز بهوية وكالتك مع البحث الحي للطيران والفنادق، والدفع متعدد العملات (SAR, AED, USD, EUR, GBP)، ودعم اللغتين English & Arabic (RTL)، والإصدار الآلي خلال 3 إلى 5 أسابيع بعد جاهزية بيانات الربط.',
      },
      {
        id: 'ota-suppliers',
        category: 'ota',
        question: 'ما هي شبكات GDS وواجهات NDC وبوابات الدفع التي تربطونها؟',
        answer:
          'نربط مباشرة مع أنظمة Amadeus و Sabre و Travelport إلى جانب واجهات NDC للخطوط الجوية ومزودي الفنادق والنقل البري. كما ندعم خيارات الدفع الإقليمية مثل مدى وفيزا وماستركارد و Apple Pay عبر بوابات متوافقة مع PCI-DSS.',
      },
      {
        id: 'iata-guarantee',
        category: 'iata',
        question: 'هل نحتاج إلى ضمان بنكي كبير لتفعيل نظام IATA EasyPay؟',
        answer:
          'لا. يعتمد نظام أياتا إيزي باي على محفظة مموّلة مسبقاً بنظام الدفع حسب الاستخدام، مما يمكّن الوكالات المعتمدة من إصدار تذاكر BSP مباشرة دون تجميد رأس المال في ضمانات بنكية طويلة الأمد.',
      },
      {
        id: 'iata-window',
        category: 'iata',
        question: 'كم تستغرق إجراءات التقديم والتوثيق لنظام IATA EasyPay؟',
        answer:
          'تستغرق مراجعة الأهلية وتجهيز المستندات النظامية والتقديم عبر بوابة عملاء IATA عادةً من 7 إلى 12 أسبوعاً حسب الدولة وجاهزية الوثائق.',
      },
      {
        id: 'marketing-scope',
        category: 'marketing',
        question: 'ما هي خدمات التسويق الرقمي المتاحة لوكالات السفر؟',
        answer:
          'ندير حملات Google Search باللغتين العربية والإنجليزية للمسارات عالية الطلب، وحملات إنستغرام وسناب شات وتيك توك و Meta للعمرة والباقات السياحية، وتحسين محركات البحث (SEO)، مع تقارير شفافة لتكلفة الحجز والعائد على الإنفاق الإعلاني في السعودية والإمارات والخليج.',
      },
    ],
    ctaTitle: 'هل لديك سؤال آخر؟',
    ctaLead:
      'تواصل مع فريقنا مباشرة عبر البريد الإلكتروني أو واتساب، أو أرسل طلب استشارة لوكالتك.',
    ctaPrimary: 'تواصل معنا',
    whatsappLabel: 'واتساب ‎+966599107939',
  },
}

export function Flyo2FaqsView({ initialLocale = 'en' }: { initialLocale?: Flyo2Locale }) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all')
  const [openId, setOpenId] = useState<string>('gds-privacy')

  const isAr = locale === 'ar'
  const copy = faqCopy[locale]
  const basePath = isAr ? '/ar' : ''

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar-SA' : 'en'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [isAr])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetUrl = next === 'ar' ? '/ar/faqs' : '/faqs'
      if (window.location.pathname !== targetUrl) {
        window.history.replaceState(null, '', targetUrl)
      }
    }
  }

  const filteredItems =
    activeCategory === 'all'
      ? copy.items
      : copy.items.filter((item) => item.category === activeCategory)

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
        activePage="faqs"
        onSwitchLocale={handleSwitchLocale}
      />

      <main className="mx-auto w-full max-w-[1680px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12 xl:px-12">
        <Link
          href={basePath || '/'}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-[#38BDF8]"
        >
          <ArrowLeft className={`size-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{copy.backToHome}</span>
        </Link>

        <div className="mt-6 border-b border-white/[0.08] pb-8 sm:mt-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
            <HelpCircle className="size-4 shrink-0" aria-hidden="true" />
            <span>{copy.badge}</span>
          </div>
          <h1 className="mt-3 text-balance text-[1.85rem] font-bold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {copy.lead}
          </p>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label={isAr ? 'تصنيفات الأسئلة' : 'FAQ categories'}
            className="mt-6 flex flex-wrap gap-2"
          >
            {copy.categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.id)
                    const firstMatch =
                      cat.id === 'all'
                        ? copy.items[0]
                        : copy.items.find((item) => item.category === cat.id)
                    if (firstMatch) setOpenId(firstMatch.id)
                  }}
                  className={`h-9 whitespace-nowrap rounded-lg border px-3.5 text-xs font-semibold transition-colors sm:text-[13px] ${
                    isActive
                      ? 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#38BDF8]'
                      : 'border-white/[0.1] bg-white/[0.03] text-slate-300 hover:border-white/[0.22] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Accordion List */}
        <div className="mt-8 divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0A0E14]/90">
          {filteredItems.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-white/[0.02] sm:px-6 sm:py-5"
                >
                  <span className="font-display text-sm font-semibold leading-snug text-white sm:text-[15px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-[#38BDF8] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-slate-300 sm:px-6">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Help CTA */}
        <div className="mt-10 rounded-xl border border-white/[0.1] bg-gradient-to-br from-[#0F172A]/80 via-[#090D18]/90 to-[#060911]/95 px-5 py-8 text-center sm:px-8">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            {copy.ctaTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
            {copy.ctaLead}
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`${basePath}/get-started`}
              className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#38BDF8] to-blue-500 px-6 text-sm font-bold text-[#05070A] shadow-lg shadow-sky-500/20 transition-transform hover:scale-[1.02] sm:w-auto"
            >
              <span>{copy.ctaPrimary}</span>
              <ArrowRight
                className={`size-4 ${isAr ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </Link>
            <a
              href="https://wa.me/966599107939"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/35 bg-emerald-400/10 px-5 text-sm font-medium text-emerald-300 transition-colors hover:border-emerald-400/60 hover:text-emerald-200 sm:w-auto"
            >
              <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>{copy.whatsappLabel}</span>
            </a>
            <a
              href="mailto:Support@flyO2.com"
              dir="ltr"
              className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-5 text-sm font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/45 hover:text-white sm:w-auto"
            >
              <Mail className="size-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>Support@flyO2.com</span>
            </a>
          </div>
        </div>
      </main>

      <Flyo2OxygenFooter isAr={isAr} />
    </div>
  )
}
