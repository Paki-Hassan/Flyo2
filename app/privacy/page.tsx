import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Mail } from 'lucide-react'
import { Flyo2Logo } from '@/components/flyo2/flyo2-logo'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Flyo2.com collects, uses, stores, and protects personal and agency information submitted through our travel solutions platform.',
}

const sections = [
  {
    id: 'overview',
    title: '01. Overview',
    body: [
      'Flyo2.com ("Flyo2", "we", "our", or "us") provides travel technology, custom OTA platform development, GDS commercial advisory, workflow integration, and IATA EasyPay onboarding assistance. This Privacy Policy explains how we handle information when you visit flyo2.com or submit a consultation request.',
      'We do not sell, rent, or trade your personal information to third-party advertisers or data brokers.',
    ],
  },
  {
    id: 'information-collected',
    title: '02. Information We Collect',
    body: [
      'Information you provide directly: When you submit a consultation or discovery-call inquiry, we collect your full name, agency or company name, work email address, phone number, selected solution focus, and any project brief or monthly volume details you choose to share.',
      'Technical and usage data: Like most websites, standard server logs may record browser type, device type, referring page, approximate region, IP address, and request timestamps strictly for security, reliability, and diagnostics.',
    ],
  },
  {
    id: 'how-we-use',
    title: '03. How We Use Information',
    body: [
      'Respond to consultation requests and prepare scoped commercial or technical proposals for your travel agency.',
      'Coordinate GDS integration assessments, OTA platform setup, and IATA EasyPay onboarding discussions.',
      'Maintain site security, detect abuse, prevent fraudulent submissions, and comply with applicable legal or regulatory obligations.',
    ],
  },
  {
    id: 'third-party-services',
    title: '04. Service Providers & External Links',
    body: [
      'We may rely on trusted cloud hosting providers to operate our website securely under strict confidentiality and security controls.',
      'Any integration with external travel networks such as Amadeus, Sabre, Travelport, or IATA EasyPay is conducted strictly under separate agency agreements authorized by your business.',
      'Where our site links to external websites or services, their own privacy practices apply.',
    ],
  },
  {
    id: 'storage-security',
    title: '05. Data Retention & Security',
    body: [
      'We apply reasonable administrative, technical, and transport-level safeguards (including HTTPS encryption and security headers) to protect submitted information from unauthorized access, alteration, or disclosure.',
      'Consultation inquiries are retained only as long as necessary to respond to your request, maintain active advisory records, or satisfy applicable legal, accounting, and audit requirements.',
    ],
  },
  {
    id: 'your-rights',
    title: '06. Your Privacy Rights',
    body: [
      'Depending on your jurisdiction—including under Saudi Arabia’s Personal Data Protection Law (PDPL) and comparable regional frameworks—you may have the right to request access to, correction of, or deletion of personal information you have submitted to us, or to object to certain forms of processing.',
      'To exercise any of these rights or request deletion of a consultation inquiry, email support@flyo2.com or use the inquiry form on our homepage and reference your inquiry code (for example, FLY-XXXXX) if available.',
    ],
  },
  {
    id: 'cookies',
    title: '07. Cookies & Local Preferences',
    body: [
      'Flyo2.com keeps cookie usage minimal and does not run cross-site advertising trackers. Essential browser state may be used solely to support core site functionality.',
    ],
  },
  {
    id: 'changes',
    title: '08. Policy Updates',
    body: [
      'We may revise this Privacy Policy from time to time to reflect updates to our travel solutions platform, advisory services, or legal requirements. Any updates will be published on this page with a revised effective date.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-[#F8FAFC]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030712]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 lg:px-8">
          <Link
            href="/"
            aria-label="FlyO2.com Home"
            className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            <Flyo2Logo variant="dark" size="md" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            <Link
              href="/#solutions"
              className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Solutions
            </Link>
            <Link
              href="/#architecture"
              className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Architecture
            </Link>
            <Link
              href="/#faq"
              className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              FAQ
            </Link>
            <Link
              href="/#contact"
              className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Contact
            </Link>
          </nav>

          <div className="flex shrink-0 items-center">
            <Link
              href="/#contact"
              className="inline-flex h-9 items-center whitespace-nowrap shrink-0 rounded-lg bg-white px-4 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              Request Briefing
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-sky-300"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Back to Flyo2.com</span>
        </Link>

        <div className="mt-8 border-b border-white/10 pb-10">
          <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
            Legal · Effective December 20, 2026
          </p>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Clear details on how Flyo2.com collects, uses, stores, and protects information when
            you explore our travel solutions or request a consultation.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Privacy policy sections" className="sticky top-24 space-y-2.5 text-sm">
              <p className="mb-3 font-mono text-xs font-medium text-slate-500">On this page</p>
              {sections.map((section) => (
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
                09. Contact Us
              </a>
            </nav>
          </aside>

          <div className="max-w-3xl divide-y divide-white/10">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 py-8 first:pt-0"
              >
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
                09. Contact Us
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                If you have questions about this Privacy Policy or wish to request access to,
                correction of, or deletion of your inquiry data, please contact the Flyo2.com
                advisory desk in Riyadh.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <a
                  href="mailto:support@flyo2.com"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-sky-300"
                >
                  <Mail className="size-4 text-sky-400" aria-hidden="true" />
                  <span className="font-mono">support@flyo2.com</span>
                </a>
                <Link
                  href="/#contact"
                  className="text-sm font-semibold text-sky-400 hover:underline hover:underline-offset-4"
                >
                  Submit an inquiry form
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="mt-16 border-t border-white/10 bg-[#02050B] text-slate-400">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-8 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} Flyo2.com. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/privacy" className="text-white">
              Privacy Policy
            </Link>
            <span>Riyadh · English &amp; Arabic Advisory Desk</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
