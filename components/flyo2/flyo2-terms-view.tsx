'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, FileText, Mail } from 'lucide-react'
import { type Flyo2Locale } from './flyo2-data'
import { Flyo2Header } from './flyo2-header'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

interface TermsItem {
  label?: string
  text: string
}

interface TermsSection {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: TermsItem[]
}

interface TermsBundle {
  backToHome: string
  badge: string
  eyebrow: string
  title: string
  intro: string
  tocLabel: string
  sections: TermsSection[]
  privacyLinkLabel: string
  inquiryLinkLabel: string
}

const termsCopy: Record<Flyo2Locale, TermsBundle> = {
  en: {
    backToHome: 'Back to Flyo2.com',
    badge: 'FlyO2.com & GDS Pro - Legal Terms',
    eyebrow: 'Last Updated: December 21, 2026 - https://flyo2.com/terms',
    title: 'Terms & Conditions — FlyO2.com & GDS Pro',
    intro:
      'Welcome to FlyO2.com ("FlyO2," "we," "us," or "our"). These Terms & Conditions ("Terms") govern your access to and use of the FlyO2.com website, our enterprise travel technology solutions, and our software products, including the GDS Pro browser extension (collectively, the "Services"). By accessing our website, engaging our services, or installing our software, you agree to these Terms. If you are entering into these Terms on behalf of a travel agency, tour operator, or corporate entity, you represent that you have full legal authority to bind that entity.',
    tocLabel: 'On this page',
    sections: [
      {
        id: 'scope-of-services',
        title: 'Scope of Services',
        paragraphs: [
          'FlyO2 provides end-to-end travel technology and consulting solutions alongside specialized agent productivity software:',
        ],
        bullets: [
          {
            label: 'Enterprise Travel Solutions',
            text: 'Custom Online Travel Agency (OTA) development, B2B/B2C booking engines, Global Distribution System (GDS) and NDC API integrations (including Amadeus and Sabre), agency workflow automation, digital marketing services, and advisory/setup support for GDS incentive agreements and pre-paid IATA settlement structures (such as IATA EasyPay).',
          },
          {
            label: 'GDS Pro Browser Extension',
            text: 'A client-side productivity extension designed to assist travel agents with local passport OCR/MRZ scanning, passenger queue formatting (P1–P9), GDS command insertion, airline contact presets, and visual itinerary card generation.',
          },
        ],
      },
      {
        id: 'non-affiliation',
        title: 'Non-Affiliation & Third-Party Platforms',
        paragraphs: [
          "FlyO2.com and GDS Pro are independent technology offerings. FlyO2 is not affiliated with, endorsed by, sponsored by, or officially connected to Amadeus IT Group, Sabre Corporation, Travelport, the International Air Transport Association (IATA), or any airline, bedbank, or payment processor, unless explicitly stated in a written partnership agreement. All third-party trademarks, GDS terminals, and accreditation standards remain subject to their respective owners' terms, approval criteria, and compliance rules.",
        ],
      },
      {
        id: 'client-responsibilities',
        title: 'Client & User Responsibilities',
        bullets: [
          {
            label: 'Regulatory & Accreditation Compliance',
            text: 'For OTA, GDS, and IATA consulting or integration projects, you are solely responsible for obtaining and maintaining all required tourism licenses, commercial registrations, IATA/non-IATA accreditations, payment gateway approvals, and supplier contracts in your operating jurisdictions.',
          },
          {
            label: 'Mandatory Human Verification (GDS Pro & Automation)',
            text: 'Optical character recognition (OCR) extracts data from passports automatically but can misread low-resolution, glared, or damaged document images. Travel agents must verify all extracted details—including passenger names, document numbers, dates of birth, expiration dates, APIS entries, fare rules, and GDS commands—before entering them into the GDS or issuing tickets. Agents and agencies are solely responsible in case of any name mismatch or mistake; FlyO2.com is not responsible or liable to any travel agent or airline.',
          },
          {
            label: 'Lawful Data Authorization',
            text: 'You represent that you have obtained all necessary passenger consents and legal authority to process traveler records, payment details, and passports across your systems and terminals.',
          },
        ],
      },
      {
        id: 'commercial-engagements',
        title: 'Commercial Engagements & Custom Projects',
        paragraphs: [
          'Custom OTA builds, API integrations, marketing retainers, and GDS/IATA setup engagements are governed by a separate Statement of Work (SOW) or Master Services Agreement (MSA). In the event of any conflict between a signed SOW/MSA and these general website Terms, the signed SOW/MSA shall prevail for that project.',
        ],
      },
      {
        id: 'intellectual-property',
        title: 'Intellectual Property',
        bullets: [
          {
            label: 'FlyO2 IP',
            text: 'All software code, extension architecture, proprietary frameworks, designs, trademarks, and documentation provided by FlyO2 remain the exclusive property of FlyO2.com.',
          },
          {
            label: 'Client IP & Content',
            text: 'You retain full ownership of your agency branding, logos, customer records, and custom domain assets. For custom OTA deployments, intellectual property rights to bespoke deliverables are governed by your signed SOW/MSA.',
          },
          {
            label: 'License Restrictions',
            text: 'You may not reverse engineer, decompile, disassemble, sublicense, resell, or redistribute GDS Pro or any proprietary FlyO2 software without prior written consent.',
          },
        ],
      },
      {
        id: 'disclaimer',
        title: 'Disclaimer of Warranties',
        paragraphs: [
          'OUR WEBSITE, CONSULTING GUIDANCE, AND SOFTWARE PRODUCTS (INCLUDING GDS PRO) ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. FLYO2.COM DOES NOT GUARANTEE APPROVAL FOR IATA ACCREDITATION, SPECIFIC GDS INCENTIVE TIERS, UNINTERRUPTED THIRD-PARTY API UPTIME, OR 100% ERROR-FREE OCR EXTRACTION.',
        ],
      },
      {
        id: 'limitation-of-liability',
        title: 'Limitation of Liability',
        paragraphs: [
          "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, FLYO2.COM SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO AIRLINE AGENCY DEBIT MEMOS (ADMs), TICKET REISSUE PENALTIES, DENIED BOARDING CLAIMS, CHARGEBACKS, API DOWNTIME, LOSS OF PROFITS, OR LOSS OF DATA ARISING OUT OF YOUR USE OF OUR SERVICES OR SOFTWARE. IN NO EVENT SHALL FLYO2'S AGGREGATE LIABILITY EXCEED THE TOTAL FEES PAID BY YOU TO FLYO2 FOR THE SPECIFIC SERVICE OR SOFTWARE GIVING RISE TO THE CLAIM IN THE TWELVE (12) MONTHS PRECEDING THE EVENT.",
        ],
      },
      {
        id: 'modifications-termination',
        title: 'Modifications & Termination',
        paragraphs: [
          'We reserve the right to update these Terms, modify software features, or suspend access for violations of these Terms at any time. Updated Terms take effect upon posting to https://flyo2.com.',
        ],
      },
      {
        id: 'governing-law-contact',
        title: 'Governing Law & Contact',
        paragraphs: [
          "These Terms are governed by the laws applicable to FlyO2.com's principal place of business, without regard to conflict-of-law principles. For legal, commercial, or support inquiries, contact Support@flyO2.com.",
        ],
      },
    ],
    privacyLinkLabel: 'Privacy Policy (GDS Pro)',
    inquiryLinkLabel: 'Submit an inquiry form',
  },
  ar: {
    backToHome: 'العودة إلى Flyo2.com',
    badge: 'FlyO2.com و GDS Pro - الشروط القانونية',
    eyebrow: 'آخر تحديث: 21 ديسمبر 2026 - https://flyo2.com/ar/terms',
    title: 'الشروط والأحكام — FlyO2.com و GDS Pro',
    intro:
      'مرحباً بك في FlyO2.com ("FlyO2" أو "نحن" أو "لنا"). تنظم هذه الشروط والأحكام ("الشروط") وصولك إلى موقع FlyO2.com واستخدامك لحلول تقنية السفر للمؤسسات ومنتجاتنا البرمجية، بما في ذلك إضافة متصفح GDS Pro (يُشار إليها مجتمعة بـ "الخدمات"). من خلال دخولك إلى موقعنا أو التعاقد على خدماتنا أو تثبيت برامجنا، فإنك توافق على هذه الشروط. وإذا كنت تدخل في هذه الشروط نيابةً عن وكالة سفر أو منظم رحلات أو كيان اعتباري، فإنك تقر بامتلاكك الصلاحية القانونية الكاملة لإلزام ذلك الكيان.',
    tocLabel: 'محتويات الصفحة',
    sections: [
      {
        id: 'scope-of-services',
        title: 'نطاق الخدمات',
        paragraphs: [
          'تقدم FlyO2 حلول تقنية واستشارات متكاملة لقطاع السفر إلى جانب برمجيات إنتاجية متخصصة لموظفي الحجز:',
        ],
        bullets: [
          {
            label: 'حلول السفر للمؤسسات',
            text: 'تطوير مواقع وكالات السفر الإلكترونية المخصصة (OTA)، ومحركات الحجز B2B/B2C، وربط أنظمة التوزيع العالمية (GDS) وواجهات NDC (بما في ذلك أماديوس وسيبر)، وأتمتة سير عمل الوكالات، وخدمات التسويق الرقمي، والدعم الاستشاري والإعدادي لاتفاقيات حوافز GDS وهياكل التسوية مسبقة الدفع لـ IATA (مثل IATA EasyPay).',
          },
          {
            label: 'إضافة متصفح GDS Pro',
            text: 'إضافة إنتاجية تعمل محلياً على جهاز العميل لمساعدة وكلاء السفر في مسح جوازات السفر عبر OCR/MRZ، وتنسيق قوائم المسافرين (P1–P9)، وإدراج أوامر GDS، وقوالب التواصل مع شركات الطيران، وإنشاء بطاقات خط السير المرئية.',
          },
        ],
      },
      {
        id: 'non-affiliation',
        title: 'الاستقلالية ومنصات الأطراف الثالثة',
        paragraphs: [
          'تُعد FlyO2.com و GDS Pro حلولاً تقنية مستقلة. لا ترتبط FlyO2 ولا تحظى باعتماد أو رعاية أو صلة رسمية مع Amadeus IT Group أو Sabre Corporation أو Travelport أو الاتحاد الدولي للنقل الجوي (IATA) أو أي شركة طيران أو مزود فنادق أو معالج مدفوعات، ما لم يُنص صراحةً على خلاف ذلك في اتفاقية شراكة مكتوبة. وتظل جميع العلامات التجارية ومحطات GDS ومعايير الاعتماد خاضعةً لشروط ومعايير وضوابط مالكيها المعنيين.',
        ],
      },
      {
        id: 'client-responsibilities',
        title: 'مسؤوليات العميل والمستخدم',
        bullets: [
          {
            label: 'الامتثال النظامي والاعتمادات',
            text: 'بالنسبة لمشاريع OTA و GDS واستشارات IATA أو التكامل، تقع على عاتقك وحدك مسؤولية الحصول على كافة التراخيص السياحية والسجلات التجارية واعتمادات IATA/غير IATA وموافقات بوابات الدفع وعقود الموردين اللازمة في نطاق عملك والحفاظ على سريانها.',
          },
          {
            label: 'المراجعة البشرية الإلزامية (GDS Pro والأتمتة)',
            text: 'تقوم تقنية التعرف البصري على الحروف (OCR) باستخراج البيانات تلقائياً من جوازات السفر، ولكنها قد تخطئ في قراءة الصور منخفضة الدقة أو التالفة. يجب على موظفي السفر التحقق من جميع البيانات المستخرجة—بما في ذلك أسماء المسافرين وأرقام الوثائق وتواريخ الميلاد والانتهاء وإدخالات APIS وقواعد الأسعار وأوامر GDS—قبل إدخالها في نظام GDS أو إصدار التذاكر. تتحمل وكالة السفر وموظفوها وحدهم المسؤولية الكاملة في حال أي عدم تطابق في الأسماء أو خطأ، ولا تتحمل FlyO2.com أي مسؤولية تجاه وكالات السفر أو شركات الطيران.',
          },
          {
            label: 'التفويض القانوني لمعالجة البيانات',
            text: 'تقر بأنك حصلت على كافة موافقات المسافرين اللازمة والصلاحية القانونية لمعالجة سجلات المسافرين وبيانات الدفع وجوازات السفر عبر أنظمتك ومحطاتك.',
          },
        ],
      },
      {
        id: 'commercial-engagements',
        title: 'التعاقدات التجارية والمشاريع المخصصة',
        paragraphs: [
          'تخضع مشاريع تطوير OTA المخصصة، وعمليات ربط API، وعقود التسويق، وإعداد GDS/IATA لنطاق عمل (SOW) أو اتفاقية خدمات رئيسية (MSA) منفصلة. وفي حال وجود أي تعارض بين نطاق عمل أو اتفاقية موقعة وهذه الشروط العامة للموقع، تسري أحكام الاتفاقية أو نطاق العمل الموقع لذلك المشروع.',
        ],
      },
      {
        id: 'intellectual-property',
        title: 'الملكية الفكرية',
        bullets: [
          {
            label: 'الملكية الفكرية لـ FlyO2',
            text: 'تظل جميع الشفرات البرمجية وهيكلة الإضافة والأطر الخاصة والتصاميم والعلامات التجارية والوثائق المقدمة من FlyO2 ملكاً حصرياً لـ FlyO2.com.',
          },
          {
            label: 'الملكية الفكرية ومحتوى العميل',
            text: 'تحتفظ بالملكية الكاملة لهوية وكالتك وشعاراتك وسجلات عملائك وأصول نطاقك المخصص. وبالنسبة لمنصات OTA المطورة خصيصاً، تُنظم حقوق الملكية الفكرية للمخرجات الخاصة بموجب اتفاقية SOW/MSA الموقعة.',
          },
          {
            label: 'قيود الترخيص',
            text: 'لا يجوز لك إجراء الهندسة العكسية أو فك التجميع أو التفكيك أو الترخيص من الباطن أو إعادة بيع أو توزيع إضافة GDS Pro أو أي برمجيات مملوكة لـ FlyO2 دون موافقة خطية مسبقة.',
          },
        ],
      },
      {
        id: 'disclaimer',
        title: 'إخلاء المسؤولية عن الضمانات',
        paragraphs: [
          'يُقدَّم موقعنا والإرشاد الاستشاري والمنتجات البرمجية (بما في ذلك GDS Pro) "كما هي" و"حسب التوفر" دون أي ضمانات من أي نوع، صريحة أو ضمنية. ولا تضمن FLYO2.COM الموافقة على اعتماد IATA، أو شرائح حوافز GDS محددة، أو الاستمرارية المطلقة لخدمات واجهات الأطراف الثالثة، أو خلو استخراج OCR من الأخطاء بنسبة 100%.',
        ],
      },
      {
        id: 'limitation-of-liability',
        title: 'حدود المسؤولية',
        paragraphs: [
          'إلى أقصى حد يسمح به القانون المعمول به، لا تتحمل FLYO2.COM أي مسؤولية عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو تأديبية، بما في ذلك على سبيل المثال لا الحصر مذكرات الخصم الصادرة عن شركات الطيران (ADMs)، وغرامات إعادة إصدار التذاكر، ومطالبات منع الصعود إلى الطائرة، وعمليات الاسترداد المالي (Chargebacks)، وتوقف واجهات البرمجة، أو خسارة الأرباح أو البيانات الناتجة عن استخدام خدماتنا أو برمجياتنا. وفي جميع الأحوال، لا يتجاوز إجمالي مسؤولية FLYO2 المبالغ الفعلية المدفوعة من قبلك إلى FLYO2 مقابل الخدمة أو البرنامج المحدد محل المطالبة خلال الاثني عشر (12) شهراً السابقة للواقعة.',
        ],
      },
      {
        id: 'modifications-termination',
        title: 'التعديلات والإنهاء',
        paragraphs: [
          'نحتفظ بالحق في تحديث هذه الشروط أو تعديل مزايا البرامج أو تعليق الوصول عند مخالفة هذه الشروط في أي وقت. وتسري الشروط المحدثة فور نشرها على https://flyo2.com.',
        ],
      },
      {
        id: 'governing-law-contact',
        title: 'القانون الحاكم والتواصل',
        paragraphs: [
          'تخضع هذه الشروط للقوانين المعمول بها في مقر العمل الرئيسي لـ FlyO2.com، دون اعتبار لقواعد تنازع القوانين. وللاستفسارات القانونية أو التجارية أو الدعم الفني، يرجى التواصل عبر Support@flyO2.com.',
        ],
      },
    ],
    privacyLinkLabel: 'سياسة الخصوصية (GDS Pro)',
    inquiryLinkLabel: 'تعبئة نموذج الاستشارة',
  },
}

export function Flyo2TermsView({ initialLocale = 'en' }: { initialLocale?: Flyo2Locale }) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)
  const isAr = locale === 'ar'
  const copy = termsCopy[locale]

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar-SA' : 'en'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [isAr])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetUrl = next === 'ar' ? '/ar/terms' : '/terms'
      if (window.location.pathname !== targetUrl) {
        window.history.replaceState(null, '', targetUrl)
      }
    }
  }

  const basePath = isAr ? '/ar' : ''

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
        activePage="terms"
        onSwitchLocale={handleSwitchLocale}
      />

      <main className="mx-auto w-full max-w-[1680px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12 xl:px-12">
        <Link
          href={basePath || '/'}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-sky-300"
        >
          <ArrowLeft className={`size-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{copy.backToHome}</span>
        </Link>

        <div className="mt-6 border-b border-white/[0.08] pb-8 sm:mt-8 sm:pb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-400">
            <FileText className="size-4 shrink-0" aria-hidden="true" />
            <span>{copy.badge}</span>
          </div>
          <p className="mt-2.5 text-xs font-medium text-slate-400">{copy.eyebrow}</p>
          <h1 className="mt-3 text-balance text-[1.85rem] font-bold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {copy.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Terms sections" className="sticky top-24 space-y-2.5 text-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 rtl:normal-case rtl:tracking-normal">
                {copy.tocLabel}
              </p>
              {copy.sections.map((section, idx) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`block transition-colors hover:text-sky-300 ${
                    idx === 0 ? 'font-medium text-sky-300' : 'text-slate-400'
                  }`}
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 divide-y divide-white/[0.08]">
            {copy.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 py-8 first:pt-0">
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  {section.title}
                </h2>

                {section.paragraphs && section.paragraphs.length > 0 && (
                  <div className="mt-3.5 space-y-3.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <dl className="mt-4 divide-y divide-white/[0.08] rounded-xl border border-white/[0.09] bg-[#0A0E14] px-5 py-2 sm:px-6">
                    {section.bullets.map((item) => (
                      <div key={item.label ?? item.text} className="py-4">
                        {item.label && (
                          <dt className="text-sm font-semibold text-sky-300">{item.label}:</dt>
                        )}
                        <dd className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {item.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            ))}

            <div className="flex flex-wrap items-center gap-6 py-8">
              <a
                href="mailto:Support@flyO2.com"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-sky-300"
              >
                <Mail className="size-4 text-sky-400" aria-hidden="true" />
                <span dir="ltr" className="font-semibold">
                  Support@flyO2.com
                </span>
              </a>
              <Link
                href={isAr ? '/ar/privacy-policy-GDS-Pro' : '/privacy-policy-GDS-Pro'}
                className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
              >
                {copy.privacyLinkLabel}
              </Link>
              <Link
                href={isAr ? '/ar/privacy-policy' : '/privacy-policy'}
                className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
              >
                {isAr ? 'سياسة الخصوصية (FlyO2.com)' : 'Privacy Policy (FlyO2.com)'}
              </Link>
              <Link
                href={isAr ? '/ar/dpt' : '/dpt'}
                className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
              >
                {isAr ? 'شروط معالجة البيانات (DPT)' : 'Data Processing Terms'}
              </Link>
              <Link
                href={`${basePath}/get-started`}
                className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
              >
                {copy.inquiryLinkLabel}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Flyo2OxygenFooter isAr={isAr} />
    </div>
  )
}
