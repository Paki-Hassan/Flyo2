'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Mail } from 'lucide-react'
import { type Flyo2Locale } from './flyo2-data'
import { Flyo2Header } from './flyo2-header'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

const privacyCopy = {
  en: {
    backToHome: 'Back to Flyo2.com',
    eyebrow: 'Last Updated: December 20, 2026 - flyo2.com/privacy',
    title: 'Privacy Policy for GDS Pro (FlyO2.com)',
    lead: 'GDS Pro processes all passport images, passenger details, and itinerary text 100% locally inside your browser.',
    tocLabel: 'On this page',
    gdsProToc: '01. GDS Pro Privacy Policy',
    contactToc: '10. Contact Us',
    gdsProHeading: '01. Privacy Policy for GDS Pro (FlyO2.com)',
    gdsProUpdated: 'Last Updated: December 20, 2026',
    gdsProPurpose:
      'GDS Pro has a single purpose: helping travel agents convert passport images and flight segment text into formatted GDS booking entries and shareable visual itinerary cards.',
    gdsProLocal:
      'GDS Pro processes all passport images, passenger details, and itinerary text 100% locally inside your browser.',
    gdsProCommitments: [
      {
        label: 'No External Data Transmission',
        detail:
          'GDS Pro does not upload, transmit, or store passport photos, MRZ data, or PNR details on any external server.',
      },
      {
        label: 'Local Preferences Only',
        detail:
          'Only your non-sensitive preferences (such as theme selection, saved agency AP text, and your uploaded agency logo) are stored locally via chrome.storage.local.',
      },
      {
        label: 'No Third-Party Tracking',
        detail: 'GDS Pro does not use analytics, ads, or third-party tracking scripts.',
      },
    ],
    gdsProQuestionPrefix: 'For questions, contact:',
    sections: [
      {
        id: 'overview',
        title: '02. FlyO2.com Platform Overview',
        body: [
          'Flyo2.com ("Flyo2", "we", "our", or "us") provides travel technology, custom OTA platform development, GDS commercial advisory, workflow integration, and IATA EasyPay onboarding assistance. Beyond GDS Pro’s 100% local browser execution, this policy also explains how we handle consultation inquiries submitted directly on flyo2.com.',
          'We do not sell, rent, or trade your personal information to third-party advertisers or data brokers.',
        ],
      },
      {
        id: 'information-collected',
        title: '03. Information We Collect on FlyO2.com',
        body: [
          'Information you provide directly: When you submit a consultation or discovery-call inquiry, we collect your full name, agency or company name, work email address, phone number, selected solution focus, and any project brief or monthly volume details you choose to share.',
          'Technical and usage data: Like most websites, standard server logs may record browser type, device type, referring page, approximate region, IP address, and request timestamps strictly for security, reliability, and diagnostics.',
        ],
      },
      {
        id: 'how-we-use',
        title: '04. How We Use Information',
        body: [
          'Respond to consultation requests and prepare scoped commercial or technical proposals for your travel agency.',
          'Coordinate GDS integration assessments, OTA platform setup, and IATA EasyPay onboarding discussions.',
          'Maintain site security, detect abuse, prevent fraudulent submissions, and comply with applicable legal or regulatory obligations.',
        ],
      },
      {
        id: 'third-party-services',
        title: '05. Service Providers & External Links',
        body: [
          'We may rely on trusted cloud hosting providers to operate our website securely under strict confidentiality and security controls.',
          'Any integration with external travel networks such as Amadeus, Sabre, Travelport, or IATA EasyPay is conducted strictly under separate agency agreements authorized by your business.',
          'Where our site links to external websites or services, their own privacy practices apply.',
        ],
      },
      {
        id: 'storage-security',
        title: '06. Data Retention & Security',
        body: [
          'We apply reasonable administrative, technical, and transport-level safeguards (including HTTPS encryption and security headers) to protect submitted information from unauthorized access, alteration, or disclosure.',
          'Consultation inquiries are retained only as long as necessary to respond to your request, maintain active advisory records, or satisfy applicable legal, accounting, and audit requirements.',
        ],
      },
      {
        id: 'your-rights',
        title: '07. Your Privacy Rights',
        body: [
          'Depending on your jurisdiction—including under Saudi Arabia’s Personal Data Protection Law (PDPL) and comparable regional frameworks—you may have the right to request access to, correction of, or deletion of personal information you have submitted to us, or to object to certain forms of processing.',
          'To exercise any of these rights or request deletion of a consultation inquiry, email support@flyo2.com or use the inquiry form on our Get Started page and reference your inquiry code (for example, FLY-XXXXX) if available.',
        ],
      },
      {
        id: 'cookies',
        title: '08. Cookies & Browser Storage',
        body: [
          'Flyo2.com keeps cookie usage minimal and does not run cross-site advertising trackers. Essential browser state may be used solely to support core site functionality.',
        ],
      },
      {
        id: 'changes',
        title: '09. Policy Updates',
        body: [
          'We may revise this Privacy Policy from time to time to reflect updates to GDS Pro, our travel solutions platform, advisory services, or legal requirements. Any updates will be published on this page with a revised Last Updated date.',
        ],
      },
    ],
    contactTitle: '10. Contact Us',
    contactBody:
      'For questions regarding GDS Pro or FlyO2.com privacy practices, or to request access to, correction of, or deletion of any consultation inquiry data, please contact us:',
    submitFormLabel: 'Submit an inquiry form',
    homeLabel: 'Home',
  },
  ar: {
    backToHome: 'العودة إلى Flyo2.com',
    eyebrow: 'آخر تحديث: 20 ديسمبر 2026 - flyo2.com/ar/privacy',
    title: 'سياسة الخصوصية لإضافة GDS Pro ومنصة FlyO2.com',
    lead: 'تعالج إضافة GDS Pro جميع صور جوازات السفر وبيانات المسافرين ونصوص خط السير بنسبة 100% محلياً داخل متصفحك.',
    tocLabel: 'محتويات الصفحة',
    gdsProToc: '01. سياسة خصوصية GDS Pro',
    contactToc: '10. تواصل معنا',
    gdsProHeading: '01. سياسة الخصوصية لإضافة GDS Pro (FlyO2.com)',
    gdsProUpdated: 'آخر تحديث: 20 ديسمبر 2026',
    gdsProPurpose:
      'تتمتع إضافة GDS Pro بغرض واحد محدد: مساعدة وكلاء السفر على تحويل صور جوازات السفر ونصوص مقاطع الطيران إلى أوامر حجز GDS منسقة وبطاقات خط سير مرئية قابلة للمشاركة.',
    gdsProLocal:
      'تعالج إضافة GDS Pro جميع صور جوازات السفر وبيانات المسافرين ونصوص خط السير بنسبة 100% محلياً داخل متصفحك.',
    gdsProCommitments: [
      {
        label: 'عدم إرسال أي بيانات لخوادم خارجية',
        detail:
          'لا تقوم GDS Pro برفع أو إرسال أو تخزين صور جوازات السفر أو بيانات المنطقة المقروءة آلياً (MRZ) أو تفاصيل الحجز (PNR) على أي خادم خارجي.',
      },
      {
        label: 'التفضيلات المحلية فقط',
        detail:
          'يتم حفظ تفضيلاتك غير الحساسة فقط (مثل اختيار المظهر، ونص AP المحفوظ للوكالة، وشعار الوكالة المرفوع) محلياً عبر chrome.storage.local.',
      },
      {
        label: 'لا يوجد تتبع من أطراف ثالثة',
        detail: 'لا تستخدم إضافة GDS Pro أي أدوات تحليلات أو إعلانات أو سكربتات تتبع خارجية.',
      },
    ],
    gdsProQuestionPrefix: 'للاستفسارات، تواصل عبر:',
    sections: [
      {
        id: 'overview',
        title: '02. نظرة عامة على منصة FlyO2.com',
        body: [
          'تقدم Flyo2.com حلول تقنية السفر وتطوير مواقع الحجز الإلكترونية (OTA) واستشارات عقود GDS التجارية وأتمتة مسار العمل والتأهيل لنظام IATA EasyPay. بالإضافة إلى المعالجة المحلية الكاملة في إضافة GDS Pro، توضح هذه السياسة كيفية تعاملنا مع طلبات الاستشارة المقدمة عبر flyo2.com.',
          'نحن لا نبيع أو نؤجر أو نتاجر بمعلوماتك الشخصية مع أي معلنين أو وسطاء بيانات.',
        ],
      },
      {
        id: 'information-collected',
        title: '03. البيانات التي نجمعها عبر FlyO2.com',
        body: [
          'البيانات التي تقدمها مباشرة: عند إرسال طلب استشارة أو حجز مكالمة، نجمع اسمك الكامل واسم الوكالة أو الشركة وبريد العمل ورقم الهاتف ونوع الحل المطلوب وأي تفاصيل مشروع تشاركها معنا.',
          'البيانات التقنية وسجلات الخادم: قد تسجل خوادم الاستضافة القياسية نوع المتصفح والجهاز والصفحة المُحيلة وعنوان IP وتوقيت الطلب لأغراض الأمان والموثوقية فقط.',
        ],
      },
      {
        id: 'how-we-use',
        title: '04. كيفية استخدام البيانات',
        body: [
          'الرد على طلبات الاستشارة وإعداد العروض الفنية والتجارية المناسبة لوكالة السفر الخاصة بك.',
          'تنسيق دراسات التكامل مع أنظمة GDS وتجهيز مواقع OTA وإجراءات التقديم على IATA EasyPay.',
          'الحفاظ على أمان الموقع ومنع إساءة الاستخدام والالتزام بالمتطلبات النظامية والقانونية.',
        ],
      },
      {
        id: 'third-party-services',
        title: '05. مزودو الخدمة والروابط الخارجية',
        body: [
          'قد نعتمد على مزودي استضافة سحابية موثوقين لتشغيل الموقع بأمان ووفق ضوابط سرية صارمة.',
          'يتم أي ربط فعلي مع الشبكات الخارجية مثل أماديوس وسيبر وترافلبورت أو IATA EasyPay بموجب اتفاقيات وكالة مستقلة ومصرح بها من شركتك.',
          'عند انتقالك إلى روابط خارجية، تنطبق سياسات الخصوصية الخاصة بتلك المواقع.',
        ],
      },
      {
        id: 'storage-security',
        title: '06. حفظ البيانات والأمان',
        body: [
          'نطبق ضوابط إدارية وتقنية وتشفير نقل (HTTPS) لحماية طلبات الاستشارة من الوصول غير المصرح به أو التعديل أو الإفصاح.',
          'تُحفظ استفسارات الاستشارة فقط للمدة اللازمة للرد على طلبك أو استيفاء المتطلبات التعاقدية والقانونية.',
        ],
      },
      {
        id: 'your-rights',
        title: '07. حقوق الخصوصية الخاصة بك',
        body: [
          'وفقاً للأنظمة المعمول بها—بما في ذلك نظام حماية البيانات الشخصية في المملكة العربية السعودية (PDPL)—يحق لك طلب الوصول إلى بياناتك المقدمة لنا أو تصحيحها أو حذفها.',
          'لممارسة هذه الحقوق أو طلب حذف طلب استشارة، راسلنا على support@flyo2.com مع ذكر الرقم المرجعي للطلب (مثل FLY-XXXXX) إن توفر.',
        ],
      },
      {
        id: 'cookies',
        title: '08. ملفات الارتباط وتخزين المتصفح',
        body: [
          'يقتصر استخدام ملفات المتصفح على الحد الأدنى الضروري لتشغيل الوظائف الأساسية للموقع دون أي أدوات تتبع إعلانية.',
        ],
      },
      {
        id: 'changes',
        title: '09. تحديثات السياسة',
        body: [
          'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر لتعكس التطورات في إضافة GDS Pro أو خدمات Flyo2.com أو المتطلبات النظامية، مع تحديث تاريخ آخر مراجعة في أعلى الصفحة.',
        ],
      },
    ],
    contactTitle: '10. تواصل معنا',
    contactBody:
      'لأي أسئلة حول خصوصية إضافة GDS Pro أو منصة FlyO2.com، أو لطلب الوصول إلى بيانات استشارتك أو حذفها، يرجى التواصل معنا:',
    submitFormLabel: 'تعبئة نموذج الاستشارة',
    homeLabel: 'الرئيسية',
  },
} as const

export function Flyo2PrivacyView({ initialLocale = 'en' }: { initialLocale?: Flyo2Locale }) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)
  const isAr = locale === 'ar'
  const copy = privacyCopy[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
  }, [locale])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetUrl = next === 'ar' ? '/ar/privacy' : '/privacy'
      if (window.location.pathname !== targetUrl) {
        window.history.replaceState(null, '', targetUrl)
      }
    }
  }

  const basePath = isAr ? '/ar' : ''
  const homeHashBase = isAr ? '/ar' : '/'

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
        activePage="privacy"
        onSwitchLocale={handleSwitchLocale}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-14 lg:py-20">
        <Link
          href={basePath || '/'}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-sky-300"
        >
          <ArrowLeft className={`size-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{copy.backToHome}</span>
        </Link>

        <div className="mt-8 border-b border-white/[0.08] pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-400 rtl:normal-case rtl:tracking-normal">
            {copy.eyebrow}
          </p>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">{copy.lead}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Privacy policy sections" className="sticky top-24 space-y-2.5 text-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 rtl:normal-case rtl:tracking-normal">
                {copy.tocLabel}
              </p>
              <a
                href="#gds-pro"
                className="block font-medium text-sky-300 transition-colors hover:text-sky-200"
              >
                {copy.gdsProToc}
              </a>
              {copy.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-slate-400 transition-colors hover:text-sky-300"
                >
                  {section.title}
                </a>
              ))}
              <a
                href="#contact-privacy"
                className="block text-slate-400 transition-colors hover:text-sky-300"
              >
                {copy.contactToc}
              </a>
            </nav>
          </aside>

          <div className="max-w-3xl divide-y divide-white/[0.08]">
            {/* 01. Dedicated GDS Pro (FlyO2.com) Local Processing Policy */}
            <section id="gds-pro" className="scroll-mt-24 pb-10">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                {copy.gdsProHeading}
              </h2>
              <p className="mt-2 text-xs font-medium text-slate-400">{copy.gdsProUpdated}</p>

              <div className="mt-5 rounded-xl border border-white/[0.09] bg-[#0A0E14] p-6 sm:p-8">
                <p className="text-sm font-medium leading-relaxed text-white sm:text-[15px]">
                  {copy.gdsProPurpose}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {copy.gdsProLocal}
                </p>

                <dl className="mt-6 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                  {copy.gdsProCommitments.map((item) => (
                    <div key={item.label} className="py-4 last:pb-0">
                      <dt className="text-sm font-semibold text-sky-300">{item.label}:</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 border-t border-white/[0.08] pt-5 text-sm text-slate-300">
                  {copy.gdsProQuestionPrefix}{' '}
                  <a
                    dir="ltr"
                    href="mailto:support@flyo2.com"
                    className="inline-block font-semibold text-sky-400 hover:underline hover:underline-offset-4"
                  >
                    support@flyo2.com
                  </a>
                </p>
              </div>
            </section>

            {copy.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 py-8">
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  {section.title}
                </h2>
                <div className="mt-3.5 space-y-3.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <section id="contact-privacy" className="scroll-mt-24 py-8">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                {copy.contactTitle}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {copy.contactBody}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <a
                  href="mailto:support@flyo2.com"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-sky-300"
                >
                  <Mail className="size-4 text-sky-400" aria-hidden="true" />
                  <span dir="ltr" className="font-semibold">
                    support@flyo2.com
                  </span>
                </a>
                <Link
                  href={`${basePath}/get-started`}
                  className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
                >
                  {copy.submitFormLabel}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Flyo2OxygenFooter isAr={isAr} />
    </div>
  )
}
