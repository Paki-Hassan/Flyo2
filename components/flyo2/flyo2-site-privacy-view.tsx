'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react'
import { type Flyo2Locale } from './flyo2-data'
import { Flyo2Header } from './flyo2-header'
import { Flyo2OxygenFooter } from './flyo2-oxygen-footer'

const sitePrivacyCopy = {
  en: {
    backToHome: 'Back to Flyo2.com',
    badge: 'FlyO2.com — Website & Services Privacy Policy',
    eyebrow: 'Last Updated: December 23, 2026 - https://flyo2.com/privacy-policy',
    title: 'Privacy Policy (FlyO2.com)',
    lead: 'This Privacy Policy explains how FlyO2.com collects, uses, protects, and handles personal information across our website, consultation inquiries, and travel technology services.',
    noteTitle: 'Looking for the GDS Pro Chrome Extension policy?',
    noteBody:
      'Passport scanning and OCR processing inside the GDS Pro Google Chrome Extension are covered separately under our local-only policy.',
    noteLinkLabel: 'View Privacy Policy (GDS Pro)',
    tocLabel: 'On this page',
    contactToc: 'Contact Us',
    sections: [
      {
        id: 'overview',
        title: '1. Scope & Overview',
        body: [
          'FlyO2.com ("FlyO2", "we", "our", or "us") provides travel technology infrastructure, custom bilingual OTA booking websites, Amadeus & Sabre incentive advisory, IATA setup guidance (GoLite, Go Standard, and Non-IATA pathways), and digital marketing services for travel agencies and OTAs.',
          'This Privacy Policy (FlyO2.com) applies solely to information collected through flyo2.com, its inquiry and consultation forms, and direct business communications with our team. It does not govern the GDS Pro Chrome Extension, which processes passport and PNR data locally inside your browser under the separate Privacy Policy (GDS Pro).',
          'We do not sell, rent, or trade your personal information to third-party advertisers or data brokers.',
        ],
      },
      {
        id: 'information-collected',
        title: '2. Information We Collect',
        body: [
          'Information you submit directly: When you complete a consultation or Get Started form, email us, or contact us via WhatsApp, we collect the details you provide—such as your full name, agency or company name, work email address, phone number, selected service area, and project or monthly booking volume notes.',
          'Technical & diagnostic data: Our web hosting infrastructure may automatically record standard technical metadata including IP address, browser type and version, device type, referring URL, language preference, approximate location (country/region), and request timestamps for security, rate limiting, and service reliability.',
          'Communications records: We retain correspondence exchanged via Support@flyO2.com or our official WhatsApp support line to follow up on inquiries, prepare proposals, and maintain accurate advisory records.',
        ],
      },
      {
        id: 'how-we-use',
        title: '3. How We Use Information',
        body: [
          'Respond to consultation requests and prepare tailored technical or commercial proposals for your travel agency.',
          'Coordinate custom OTA platform architecture, Amadeus/Sabre/Travelport commercial reviews, IATA setup documentation guidance, and digital marketing planning.',
          'Protect the website against automated spam, abuse, and security threats (including rate limiting and form validation).',
          'Measure aggregate website traffic and improve site content, navigation, and bilingual English/Arabic usability.',
          'Comply with applicable legal, tax, accounting, or regulatory obligations.',
        ],
      },
      {
        id: 'analytics-cookies',
        title: '4. Cookies, Tag Management & Analytics',
        body: [
          'FlyO2.com uses Google Tag Manager (GTM) to manage site measurement tags and understand aggregate website usage patterns (such as page views, navigation paths, and referral sources). Depending on active tag configuration, cookies or similar browser technologies may collect pseudonymous technical identifiers.',
          'Essential browser storage may also be used to remember interface preferences such as language selection (English or Arabic) and ensure reliable page rendering.',
          'You can restrict or clear cookies at any time through your browser settings. Disabling certain cookies will not prevent you from browsing core informational pages on FlyO2.com.',
        ],
      },
      {
        id: 'service-providers',
        title: '5. Service Providers & Third-Party Links',
        body: [
          'We rely on trusted infrastructure providers—such as cloud hosting, email delivery, and tag management platforms—to operate FlyO2.com securely under appropriate confidentiality and security terms.',
          'Commercial integrations with external aviation networks (such as Amadeus, Sabre, Travelport, NDC aggregators, payment gateways, or IATA EasyPay) are executed strictly under separate agreements authorized directly by your agency.',
          'When you click external links on FlyO2.com (including WhatsApp or partner resources), those third-party services operate under their own privacy policies and terms.',
        ],
      },
      {
        id: 'retention-security',
        title: '6. Data Retention & Security',
        body: [
          'We implement reasonable administrative, technical, and transport-level safeguards—including HTTPS encryption, strict Content Security Policy (CSP) headers, input validation, honeypot spam protection, and request rate limiting—to protect submitted data against unauthorized access, loss, or alteration.',
          'Inquiry records are retained only for as long as reasonably necessary to respond to your request, manage active client engagements, or comply with applicable legal, audit, and recordkeeping requirements.',
          'While no online transmission is 100% immune to risk, we continuously review and harden our platform controls.',
        ],
      },
      {
        id: 'international-transfers',
        title: '7. International Data Transfers',
        body: [
          'Because FlyO2.com serves travel agencies across Saudi Arabia, the UAE, Bahrain, the wider GCC, and internationally, information submitted through our website may be processed on cloud infrastructure located outside your home country. Where required by law, we apply appropriate contractual and technical safeguards to protect personal data during cross-border processing.',
        ],
      },
      {
        id: 'your-rights',
        title: '8. Your Privacy Rights',
        body: [
          'Depending on your jurisdiction—including under Saudi Arabia’s Personal Data Protection Law (PDPL) and comparable regional or international frameworks—you may have the right to request access to, correction of, restriction of, or deletion of personal data you have submitted to FlyO2.com, or to withdraw consent where processing relies on consent.',
          'To exercise any of these rights or request deletion of a consultation inquiry, email Support@flyO2.com with your inquiry reference code (for example, FLY-XXXXX) if available. We will review and respond within applicable legal timeframes.',
        ],
      },
      {
        id: 'children',
        title: '9. Children’s Privacy',
        body: [
          'FlyO2.com is a B2B travel technology and agency advisory platform intended for adult business professionals and authorized agency representatives. We do not knowingly collect personal information from children or minors under 18 years of age.',
        ],
      },
      {
        id: 'changes',
        title: '10. Changes to This Policy',
        body: [
          'We may update this Privacy Policy (FlyO2.com) periodically to reflect changes in our website, services, analytics tooling, or legal obligations. Revisions will be posted on this page with an updated Last Updated date.',
        ],
      },
    ],
    contactTitle: '11. Contact Us',
    contactBody:
      'For questions about this Privacy Policy (FlyO2.com), or to submit a request to access, update, or delete your inquiry data, please contact us:',
    gdsProPrivacyLabel: 'Privacy Policy (GDS Pro)',
    termsLabel: 'Terms & Conditions',
    dptLabel: 'Data Processing Terms',
    submitFormLabel: 'Submit an inquiry form',
  },
  ar: {
    backToHome: 'العودة إلى Flyo2.com',
    badge: 'FlyO2.com — سياسة خصوصية الموقع والخدمات',
    eyebrow: 'آخر تحديث: 23 ديسمبر 2026 - https://flyo2.com/ar/privacy-policy',
    title: 'سياسة الخصوصية (FlyO2.com)',
    lead: 'توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية المعلومات الشخصية عبر موقع FlyO2.com ونماذج الاستشارات وخدمات تقنية السفر.',
    noteTitle: 'هل تبحث عن سياسة خصوصية إضافة GDS Pro؟',
    noteBody:
      'تتم تغطية مسح جوازات السفر والمعالجة المحلية داخل إضافة GDS Pro لمتصفح Google Chrome ضمن سياسة مستقلة مخصصة لها.',
    noteLinkLabel: 'عرض سياسة الخصوصية (GDS Pro)',
    tocLabel: 'محتويات الصفحة',
    contactToc: 'تواصل معنا',
    sections: [
      {
        id: 'overview',
        title: '1. النطاق ونظرة عامة',
        body: [
          'تقدم FlyO2.com بنية تحتية لتقنية السفر، وتطوير مواقع الحجز الإلكترونية (OTA) ثنائية اللغة، واستشارات حوافز أماديوس وسيبر، وإرشادات إعداد أياتا (GoLite و Go Standard و Non-IATA)، والتسويق الرقمي لوكالات السفر ومواقع الحجز.',
          'تنطبق سياسة الخصوصية (FlyO2.com) فقط على البيانات التي يتم جمعها عبر موقع flyo2.com ونماذج طلب الاستشارة والمراسلات التجارية المباشرة مع فريقنا، ولا تنطبق على إضافة GDS Pro لمتصفح Chrome التي تعالج بيانات الجوازات والحجوزات محلياً 100% داخل متصفحك وفق سياسة الخصوصية (GDS Pro) المستقلة.',
          'نحن لا نبيع أو نؤجر أو نتاجر بمعلوماتك الشخصية مع أي معلنين أو وسطاء بيانات.',
        ],
      },
      {
        id: 'information-collected',
        title: '2. البيانات التي نجمعها',
        body: [
          'البيانات التي تقدمها مباشرة: عند إرسال نموذج الاستشارة أو التواصل عبر البريد الإلكتروني أو واتساب، نجمع البيانات التي تزودنا بها مثل الاسم الكامل، واسم الوكالة أو الشركة، وبريد العمل، ورقم الهاتف، ونوع الخدمة المطلوبة، وتفاصيل المشروع أو حجم الحجوزات الشهري.',
          'البيانات التقنية وسجلات الخادم: قد تسجل بنية الاستضافة تلقائياً بيانات تقنية قياسية مثل عنوان IP، ونوع المتصفح وإصداره، ونوع الجهاز، والصفحة المُحيلة، وتفضيل اللغة، والدولة/المنطقة التقريبية، وتوقيت الطلب لأغراض الأمان وتحديد معدل الطلبات وموثوقية الخدمة.',
          'سجلات المراسلات: نحتفظ بالمراسلات التي تتم عبر Support@flyO2.com أو رقم واتساب الرسمي لمتابعة الاستفسارات وإعداد العروض والاحتفاظ بسجلات الاستشارة الدقيقة.',
        ],
      },
      {
        id: 'how-we-use',
        title: '3. كيفية استخدام البيانات',
        body: [
          'الرد على طلبات الاستشارة وإعداد العروض الفنية والتجارية المخصصة لوكالة السفر الخاصة بك.',
          'تنسيق هندسة مواقع الحجز (OTA)، ومراجعات عقود أماديوس وسيبر وترافلبورت، وإرشادات متطلبات أياتا، وتخطيط الحملات التسويقية.',
          'حماية الموقع من الرسائل المزعجة الآلية وإساءة الاستخدام والتهديدات الأمنية (بما في ذلك تحديد معدل الطلبات والتحقق من المدخلات).',
          'قياس حركة الزيارات الإجمالية وتحسين المحتوى والتنقل وتجربة الاستخدام باللغتين العربية والإنجليزية.',
          'الالتزام بالمتطلبات القانونية والضريبية والمحاسبية والنظامية المعمول بها.',
        ],
      },
      {
        id: 'analytics-cookies',
        title: '4. ملفات الارتباط وإدارة الوسوم والتحليلات',
        body: [
          'يستخدم موقع FlyO2.com أداة Google Tag Manager (GTM) لإدارة وسوم القياس وفهم أنماط الاستخدام الإجمالية للموقع (مثل مشاهدات الصفحات ومسارات التنقل ومصادر الإحالة). وقد تستخدم الوسوم المفعّلة ملفات ارتباط أو معرّفات تقنية مستعارة لقياس الأداء.',
          'قد يُستخدم التخزين الأساسي في المتصفح لحفظ تفضيلات الواجهة مثل اللغة المختارة (العربية أو الإنجليزية) وضمان عرض الصفحات بشكل سليم.',
          'يمكنك تقييد ملفات الارتباط أو حذفها في أي وقت من خلال إعدادات متصفحك دون أن يؤثر ذلك على تصفحك للمحتوى الأساسي في الموقع.',
        ],
      },
      {
        id: 'service-providers',
        title: '5. مزودو الخدمة والروابط الخارجية',
        body: [
          'نعتمد على مزودي بنية تحتية موثوقين—مثل الاستضافة السحابية وتوصيل البريد الإلكتروني وأدوات إدارة الوسوم—لتشغيل موقع FlyO2.com بأمان ووفق التزامات سرية وضوابط حماية مناسبة.',
          'تتم أي تكاملات تجارية مع شبكات السفر الخارجية (مثل أماديوس، سيبر، ترافلبورت، مزودي NDC، بوابات الدفع، أو IATA EasyPay) بموجب اتفاقيات منفصلة ومعتمدة مباشرة من وكالتك.',
          'عند النقر على روابط خارجية داخل FlyO2.com (مثل واتساب أو مواقع الشركاء)، تخضع تلك الخدمات لسياسات الخصوصية والشروط الخاصة بها.',
        ],
      },
      {
        id: 'retention-security',
        title: '6. حفظ البيانات والأمان',
        body: [
          'نطبق ضوابط إدارية وتقنية وأمنية مناسبة—بما في ذلك تشفير HTTPS، وترويسات أمان المحتوى (CSP)، والتحقق من المدخلات، وحماية النماذج ضد الإرسال الآلي، وتحديد معدل الطلبات—لحماية البيانات المرسلة من الوصول غير المصرح به أو الفقدان أو التعديل.',
          'تُحفظ سجلات الاستشارات للمدة اللازمة فقط للرد على طلبك، أو متابعة التعاقدات النشطة، أو استيفاء المتطلبات النظامية والتدقيقية.',
          'ورغم أنه لا توجد وسيلة نقل بيانات عبر الإنترنت آمنة بنسبة 100%، فإننا نراجع ضوابط الأمان ونعززها بشكل مستمر.',
        ],
      },
      {
        id: 'international-transfers',
        title: '7. نقل البيانات دولياً',
        body: [
          'نظراً لأن FlyO2.com تخدم وكالات السفر في المملكة العربية السعودية والإمارات والبحرين ودول الخليج والعالم، فقد تُعالج البيانات المقدمة عبر الموقع على بنية تحتية سحابية خارج بلد إقامتك. وعندما يقتضي النظام ذلك، نطبق ضمانات تعاقدية وتقنية مناسبة لحماية البيانات الشخصية أثناء المعالجة عبر الحدود.',
        ],
      },
      {
        id: 'your-rights',
        title: '8. حقوق الخصوصية الخاصة بك',
        body: [
          'وفقاً للأنظمة المعمول بها—بما في ذلك نظام حماية البيانات الشخصية في المملكة العربية السعودية (PDPL) والأطر الإقليمية والدولية المماثلة—يحق لك طلب الوصول إلى بياناتك الشخصية المقدمة عبر FlyO2.com أو تصحيحها أو تقييد معالجتها أو حذفها.',
          'لممارسة أي من هذه الحقوق أو طلب حذف طلب استشارة، راسلنا على Support@flyO2.com مع ذكر الرقم المرجعي للطلب (مثل FLY-XXXXX) إن توفر، وسنراجع طلبك ونرد عليك خلال المدد النظامية المعتمدة.',
        ],
      },
      {
        id: 'children',
        title: '9. خصوصية الأطفال',
        body: [
          'منصة FlyO2.com موجهة لقطاع الأعمال (B2B) ولممثلي وكالات السفر البالغين والمفوضين فقط، ولا نجمع عن قصد أي بيانات شخصية من الأطفال أو القاصرين دون سن 18 عاماً.',
        ],
      },
      {
        id: 'changes',
        title: '10. التعديلات على هذه السياسة',
        body: [
          'قد نقوم بتحديث سياسة الخصوصية (FlyO2.com) من وقت لآخر لتعكس التغييرات في الموقع أو الخدمات أو أدوات التحليل أو المتطلبات القانونية، مع نشر النسخة المحدثة وتعديل تاريخ آخر تحديث في أعلى الصفحة.',
        ],
      },
    ],
    contactTitle: '11. تواصل معنا',
    contactBody:
      'لأي استفسارات حول سياسة الخصوصية (FlyO2.com) أو لطلب الوصول إلى بيانات استشارتك أو تعديلها أو حذفها، يرجى التواصل معنا:',
    gdsProPrivacyLabel: 'سياسة الخصوصية (GDS Pro)',
    termsLabel: 'الشروط والأحكام',
    dptLabel: 'شروط معالجة البيانات (DPT)',
    submitFormLabel: 'تعبئة نموذج الاستشارة',
  },
} as const

export function Flyo2SitePrivacyView({ initialLocale = 'en' }: { initialLocale?: Flyo2Locale }) {
  const [locale, setLocale] = useState<Flyo2Locale>(initialLocale)
  const isAr = locale === 'ar'
  const copy = sitePrivacyCopy[locale]

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar-SA' : 'en'
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
  }, [isAr])

  function handleSwitchLocale(next: Flyo2Locale) {
    setLocale(next)
    if (typeof window !== 'undefined') {
      const targetUrl = next === 'ar' ? '/ar/privacy-policy' : '/privacy-policy'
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
        activePage="privacy-flyo2"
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
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-sky-400">
            <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
            <span>{copy.badge}</span>
          </div>
          <p className="mt-2.5 text-xs font-medium text-slate-400">{copy.eyebrow}</p>
          <h1 className="mt-3 text-balance text-[1.85rem] font-bold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
            {copy.lead}
          </p>

          <div className="mt-6 max-w-2xl rounded-xl border border-[#38BDF8]/25 bg-[#0A0E14]/90 p-4 sm:p-5">
            <p className="text-sm font-semibold text-white">{copy.noteTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">{copy.noteBody}</p>
            <Link
              href={isAr ? '/ar/privacy-policy-GDS-Pro' : '/privacy-policy-GDS-Pro'}
              className="mt-2.5 inline-block text-sm font-semibold text-[#38BDF8] hover:underline hover:underline-offset-4"
            >
              {copy.noteLinkLabel}
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="FlyO2.com privacy policy sections" className="sticky top-24 space-y-2.5 text-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 rtl:normal-case rtl:tracking-normal">
                {copy.tocLabel}
              </p>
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
                href="#contact-privacy-flyo2"
                className="block text-slate-400 transition-colors hover:text-sky-300"
              >
                {copy.contactToc}
              </a>
            </nav>
          </aside>

          <div className="min-w-0 divide-y divide-white/[0.08]">
            {copy.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 py-8 first:pt-0">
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

            <section id="contact-privacy-flyo2" className="scroll-mt-24 py-8">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                {copy.contactTitle}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {copy.contactBody}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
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
                  {copy.gdsProPrivacyLabel}
                </Link>
                <Link
                  href={isAr ? '/ar/terms' : '/terms'}
                  className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
                >
                  {copy.termsLabel}
                </Link>
                <Link
                  href={isAr ? '/ar/dpt' : '/dpt'}
                  className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
                >
                  {copy.dptLabel}
                </Link>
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
