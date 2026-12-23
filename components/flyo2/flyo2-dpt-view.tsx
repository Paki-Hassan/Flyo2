'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Database, Mail } from 'lucide-react'
import { type Flyo2Locale } from './flyo2-data'
import { Flyo2Header } from './flyo2-header'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

interface DptSubItem {
  label: string
  text: string
}

interface DptItem {
  label?: string
  text?: string
  subItems?: DptSubItem[]
}

interface DptSection {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: DptItem[]
}

interface DptBundle {
  backToHome: string
  badge: string
  eyebrow: string
  title: string
  intro: string
  tocLabel: string
  sections: DptSection[]
  termsLinkLabel: string
  privacyLinkLabel: string
  inquiryLinkLabel: string
}

const dptCopy: Record<Flyo2Locale, DptBundle> = {
  en: {
    backToHome: 'Back to Flyo2.com',
    badge: 'FlyO2.com & GDS Pro - Data Processing Terms',
    eyebrow: 'Last Updated: December 21, 2026 - https://flyo2.com/dpt',
    title: 'Data Processing Terms (DPT) — FlyO2.com & GDS Pro',
    intro:
      'These Data Processing Terms ("DPT") supplement the Terms & Conditions and Privacy Policy of FlyO2.com ("FlyO2") and govern how personal data is handled across both our GDS Pro browser extension and our enterprise OTA, GDS, and IATA technology services.',
    tocLabel: 'On this page',
    sections: [
      {
        id: 'roles-of-parties',
        title: 'Roles of the Parties',
        bullets: [
          {
            label: 'Travel Business / Client as Data Controller',
            text: "When your agency uses FlyO2’s software, booking platforms, or consulting services to manage traveler bookings, passenger manifests, or passport records, you act as the Data Controller and determine the lawful basis and purpose for processing personal data.",
          },
          {
            label: "FlyO2.com’s Role by Service Type",
            subItems: [
              {
                label: 'For GDS Pro (Client-Side Software)',
                text: 'FlyO2 acts strictly as a local software provider. Because GDS Pro processes all passenger data 100% locally in your browser with zero transmission to FlyO2 servers, FlyO2 does not act as a cloud host or processor of passenger data.',
              },
              {
                label: 'For Custom OTA, Integration & Managed Services',
                text: 'Where FlyO2 accesses staging environments, API logs, or booking systems during development, integration, or technical support under a written agreement, FlyO2 acts as a Data Processor strictly following your documented instructions.',
              },
            ],
          },
        ],
      },
      {
        id: 'gds-pro-architecture',
        title: 'GDS Pro Zero-Server Architecture',
        paragraphs: [
          'GDS Pro is engineered so that sensitive traveler data never leaves your local workstation:',
        ],
        bullets: [
          {
            label: '100% Local Browser Processing',
            text: 'Passport OCR scanning, MRZ parsing, passenger queue formatting, and itinerary card generation execute exclusively inside your local Chrome browser (using isolated offscreen documents and local memory).',
          },
          {
            label: 'No External Transmission',
            text: 'FlyO2 does not collect, upload, store, or view passport photos, MRZ strings, PNRs, or passenger contact numbers processed inside GDS Pro.',
          },
          {
            label: 'Local Preferences Only',
            text: 'Non-sensitive preferences (UI theme, default agency AP line, and uploaded agency logo) are stored solely on your device via chrome.storage.local.',
          },
        ],
      },
      {
        id: 'enterprise-data-handling',
        title: 'Enterprise OTA, GDS & Integration Data Handling',
        paragraphs: [
          'When you engage FlyO2 to build or integrate an OTA website, GDS/NDC feed, or agency workflow:',
        ],
        bullets: [
          {
            label: 'Data Minimization',
            text: 'FlyO2 configures booking architectures to minimize sensitive data exposure—leveraging hosted payment gateways (PCI-DSS compliant) and direct GDS/API tokenization rather than storing raw cardholder or unnecessary passport records in local web databases.',
          },
          {
            label: 'Development & Support Access',
            text: 'Any temporary access granted to FlyO2 engineers for troubleshooting or integration testing is restricted to authorized personnel under confidentiality obligations and is revoked or purged upon completion.',
          },
          {
            label: 'Third-Party Suppliers',
            text: 'When your OTA connects to third-party GDSs (Amadeus, Sabre, Travelport), airlines, bedbanks, or payment processors, data transfers to those platforms are governed by your direct agreements with those providers.',
          },
        ],
      },
      {
        id: 'security-responsibilities',
        title: 'Security Responsibilities',
        bullets: [
          {
            label: 'FlyO2 Safeguards',
            text: 'FlyO2 enforces least-privilege access controls, secure coding practices, zero third-party ad/tracking scripts inside GDS Pro, and encrypted communications across our web properties.',
          },
          {
            label: 'Client Safeguards',
            text: 'You are responsible for securing your agency workstations, browser profiles, API keys, GDS credentials, and employee access controls in compliance with applicable data protection laws (including Saudi PDPL, GDPR, and aviation security standards).',
          },
          {
            label: 'OCR Verification & Liability Disclaimer',
            text: 'OCR extracts data automatically from passports, but travel agents must verify all extracted fields before entering them into the GDS or issuing tickets. Travel agents and agencies remain solely responsible in case of any name mismatch or booking mistake; FlyO2.com is not liable to any travel agent or airline.',
          },
        ],
      },
      {
        id: 'retention-deletion-breach',
        title: 'Data Retention, Deletion & Breach Notification',
        bullets: [
          {
            label: 'GDS Pro',
            text: 'Session passport data is ephemeral in browser memory and clears when the session resets; local settings remain on your device until cleared or uninstalled.',
          },
          {
            label: 'Enterprise Services',
            text: 'Upon termination of a service engagement or upon your written request, FlyO2 will delete or return any confidential client credentials or test records held in our possession, unless retention is required by law. In the event of a confirmed security incident affecting client data held by FlyO2, we will notify you without undue delay.',
          },
        ],
      },
      {
        id: 'compliance-contact',
        title: 'Privacy & Compliance Contact',
        paragraphs: [
          'For data protection inquiries, compliance documentation, or enterprise Data Processing Agreements (DPAs), contact Support@flyO2.com or visit https://flyo2.com.',
        ],
      },
    ],
    termsLinkLabel: 'Terms & Conditions',
    privacyLinkLabel: 'Privacy Policy (GDS Pro)',
    inquiryLinkLabel: 'Submit an inquiry form',
  },
  ar: {
    backToHome: 'العودة إلى Flyo2.com',
    badge: 'FlyO2.com و GDS Pro - شروط معالجة البيانات',
    eyebrow: 'آخر تحديث: 21 ديسمبر 2026 - https://flyo2.com/ar/dpt',
    title: 'شروط معالجة البيانات (DPT) — FlyO2.com و GDS Pro',
    intro:
      'تُكمل شروط معالجة البيانات هذه ("DPT") الشروط والأحكام وسياسة الخصوصية الخاصة بـ FlyO2.com ("FlyO2")، وتنظم كيفية التعامل مع البيانات الشخصية عبر إضافة متصفح GDS Pro وخدماتنا التقنية للمؤسسات في مجالات OTA و GDS و IATA.',
    tocLabel: 'محتويات الصفحة',
    sections: [
      {
        id: 'roles-of-parties',
        title: 'أدوار الأطراف',
        bullets: [
          {
            label: 'وكالة السفر / العميل بصفته المتحكم في البيانات',
            text: 'عندما تستخدم وكالتك برمجيات FlyO2 أو منصات الحجز أو الخدمات الاستشارية لإدارة حجوزات المسافرين أو قوائم الركاب أو سجلات الجوازات، فإنك تتصرف بصفتك المتحكم في البيانات (Data Controller) وتحدد الأساس النظامي والغرض من معالجة البيانات الشخصية.',
          },
          {
            label: 'دور FlyO2.com حسب نوع الخدمة',
            subItems: [
              {
                label: 'بالنسبة لإضافة GDS Pro (برنامج يعمل على جهاز العميل)',
                text: 'تعمل FlyO2 حصرياً كمزود برمجيات محلية. ونظراً لأن GDS Pro تعالج جميع بيانات المسافرين بنسبة 100% محلياً داخل المتصفح دون أي إرسال إلى خوادم FlyO2، فإن FlyO2 لا تعمل كمضيف سحابي أو معالج لبيانات المسافرين.',
              },
              {
                label: 'بالنسبة لمواقع OTA المخصصة والتكامل والخدمات المدارة',
                text: 'عند وصول FlyO2 إلى بيئات الاختبار أو سجلات API أو أنظمة الحجز أثناء التطوير أو التكامل أو الدعم الفني بموجب اتفاقية مكتوبة، تعمل FlyO2 بصفتها معالج بيانات (Data Processor) ملتزماً بتعليماتك الموثقة فقط.',
              },
            ],
          },
        ],
      },
      {
        id: 'gds-pro-architecture',
        title: 'معمارية GDS Pro الخالية من الخوادم',
        paragraphs: [
          'صُممت إضافة GDS Pro بحيث لا تغادر بيانات المسافرين الحساسة جهاز عملك المحلي أبداً:',
        ],
        bullets: [
          {
            label: 'معالجة محلية 100% داخل المتصفح',
            text: 'تتم عمليات مسح OCR لجوازات السفر وتحليل MRZ وتنسيق قوائم المسافرين وإنشاء بطاقات خط السير حصرياً داخل متصفح Chrome المحلي (باستخدام مستندات معزولة offscreen وذاكرة محلية).',
          },
          {
            label: 'لا يوجد إرسال خارجي',
            text: 'لا تجمع FlyO2 ولا ترفع ولا تخزن ولا تطلع على صور جوازات السفر أو نصوص MRZ أو أرقام الحجز PNR أو أرقام تواصل المسافرين المعالجة داخل GDS Pro.',
          },
          {
            label: 'التفضيلات المحلية فقط',
            text: 'تُخزّن التفضيلات غير الحساسة (المظهر، سطر AP الافتراضي للوكالة، وشعار الوكالة المرفوع) حصرياً على جهازك عبر chrome.storage.local.',
          },
        ],
      },
      {
        id: 'enterprise-data-handling',
        title: 'التعامل مع البيانات في مشاريع OTA و GDS والتكامل',
        paragraphs: [
          'عند التعاقد مع FlyO2 لبناء أو ربط موقع OTA أو تغذية GDS/NDC أو أتمتة سير عمل الوكالة:',
        ],
        bullets: [
          {
            label: 'تقليل البيانات (Data Minimization)',
            text: 'تهيئ FlyO2 معماريات الحجز لتقليل تعرض البيانات الحساسة، بالاعتماد على بوابات الدفع المستضافة المتوافقة مع PCI-DSS ورموز التحقق (Tokenization) بدلاً من تخزين بيانات البطاقات أو صور الجوازات غير الضرورية في قواعد بيانات الموقع.',
          },
          {
            label: 'صلاحيات التطوير والدعم الفني',
            text: 'يقتصر أي وصول مؤقت يُمنح لمهندسي FlyO2 بغرض الصيانة أو اختبارات التكامل على الموظفين المصرح لهم الخاضعين لالتزامات السرية، ويُلغى أو يُحذف فور انتهاء المهمة.',
          },
          {
            label: 'الموردون والأطراف الثالثة',
            text: 'عند ربط موقع OTA بأنظمة GDS الخارجية (أماديوس، سيبر، ترافلبورت) أو شركات الطيران أو مزودي الفنادق أو معالجي الدفع، تخضع عمليات نقل البيانات لاتفاقياتك المباشرة مع تلك الجهات.',
          },
        ],
      },
      {
        id: 'security-responsibilities',
        title: 'المسؤوليات الأمنية',
        bullets: [
          {
            label: 'ضوابط FlyO2',
            text: 'تطبق FlyO2 ضوابط الوصول بأقل صلاحية لازمة، وممارسات البرمجة الآمنة، وعدم وجود أي سكربتات إعلانات أو تتبع داخل GDS Pro، والاتصال المشفر عبر مواقعنا.',
          },
          {
            label: 'ضوابط العميل',
            text: 'أنت مسؤول عن تأمين أجهزة الوكالة وملفات المتصفح ومفاتيح API وبيانات اعتماد GDS وصلاحيات الموظفين بما يتوافق مع أنظمة حماية البيانات المعمول بها (بما في ذلك نظام حماية البيانات الشخصية السعودي PDPL و GDPR ومعايير أمن الطيران).',
          },
          {
            label: 'التحقق من بيانات OCR وإخلاء المسؤولية',
            text: 'تستخرج تقنية OCR البيانات تلقائياً من جوازات السفر، ويجب على موظفي السفر التحقق من جميع الحقول المستخرجة قبل إدخالها في نظام GDS أو إصدار التذاكر. تتحمل وكالة السفر وموظفوها وحدهم المسؤولية الكاملة في حال أي عدم تطابق في الاسم أو خطأ، ولا تتحمل FlyO2.com أي مسؤولية تجاه وكالات السفر أو شركات الطيران.',
          },
        ],
      },
      {
        id: 'retention-deletion-breach',
        title: 'حفظ البيانات وحذفها والإبلاغ عن الحوادث',
        bullets: [
          {
            label: 'إضافة GDS Pro',
            text: 'بيانات الجوازات أثناء الجلسة مؤقتة في ذاكرة المتصفح وتُمسح عند إعادة تعيين الجلسة، بينما تبقى الإعدادات المحلية على جهازك حتى مسحها أو إزالة الإضافة.',
          },
          {
            label: 'خدمات المؤسسات',
            text: 'عند إنهاء التعاقد أو بناءً على طلبك الخطي، تقوم FlyO2 بحذف أو إعادة أي بيانات اعتماد سرية أو سجلات اختبار تحت حيازتها ما لم يتطلب القانون الاحتفاظ بها. وفي حال وقوع حادثة أمنية مؤكدة تؤثر على بيانات العميل المحتفظ بها لدى FlyO2، سنقوم بإبلاغك دون تأخير غير مبرر.',
          },
        ],
      },
      {
        id: 'compliance-contact',
        title: 'التواصل للخصوصية والامتثال',
        paragraphs: [
          'لاستفسارات حماية البيانات أو وثائق الامتثال أو اتفاقيات معالجة البيانات للمؤسسات (DPAs)، يرجى التواصل عبر Support@flyO2.com أو زيارة https://flyo2.com.',
        ],
      },
    ],
    termsLinkLabel: 'الشروط والأحكام',
    privacyLinkLabel: 'سياسة الخصوصية (GDS Pro)',
    inquiryLinkLabel: 'تعبئة نموذج الاستشارة',
  },
}

export function Flyo2DptView({ initialLocale = 'en' }: { initialLocale?: Flyo2Locale }) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)
  const isAr = locale === 'ar'
  const copy = dptCopy[locale]

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar-SA' : 'en'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [isAr])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetUrl = next === 'ar' ? '/ar/dpt' : '/dpt'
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
        activePage="dpt"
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
            <Database className="size-4 shrink-0" aria-hidden="true" />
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
            <nav aria-label="Data processing terms sections" className="sticky top-24 space-y-2.5 text-sm">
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
                        {item.text && (
                          <dd className="mt-1.5 text-sm leading-relaxed text-slate-300">
                            {item.text}
                          </dd>
                        )}
                        {item.subItems && item.subItems.length > 0 && (
                          <dd className="mt-3 space-y-3 border-s border-white/[0.1] ps-4">
                            {item.subItems.map((sub) => (
                              <div key={sub.label}>
                                <p className="text-sm font-semibold text-white">{sub.label}:</p>
                                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                                  {sub.text}
                                </p>
                              </div>
                            ))}
                          </dd>
                        )}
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
                href={isAr ? '/ar/terms' : '/terms'}
                className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
              >
                {copy.termsLinkLabel}
              </Link>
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
