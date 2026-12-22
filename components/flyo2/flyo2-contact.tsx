'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, Loader2, Mail } from 'lucide-react'
import { getFlyo2Content, type Flyo2Locale, type Flyo2SolutionId } from './flyo2-data'

interface SubmissionReceipt {
  reference: string
  createdAt: string
  name: string
  company: string
  solution: Flyo2SolutionId
}

export function Flyo2Contact({
  locale,
  selectedSolution,
  prefilledMessage,
  onSolutionChange,
  isStandalonePage = false,
}: {
  locale: Flyo2Locale
  selectedSolution: Flyo2SolutionId
  prefilledMessage: string
  onSolutionChange: (value: Flyo2SolutionId) => void
  isStandalonePage?: boolean
}) {
  const isAr = locale === 'ar'
  const copy = getFlyo2Content(locale).contact

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState(prefilledMessage)
  const [website, setWebsite] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null)

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage)
      setReceipt(null)
    }
  }, [prefilledMessage])

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError('')

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (name.trim().length < 2) {
      setError(copy.errors.name)
      return
    }
    if (company.trim().length < 2) {
      setError(copy.errors.company)
      return
    }
    if (!emailRegex.test(email.trim())) {
      setError(copy.errors.email)
      return
    }
    if (phone.trim().length < 6) {
      setError(copy.errors.phone)
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/flyo2/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          solution: selectedSolution,
          message: message.trim(),
          website,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(
            isAr
              ? 'تم إرسال عدد كبير من الطلبات. يرجى الانتظار بضع دقائق والمحاولة مجدداً.'
              : data.error || 'Too many requests. Please wait a few minutes and try again.',
          )
        }
        throw new Error(data.error || copy.errors.fallback)
      }
      setReceipt({
        reference: data.reference,
        createdAt: data.createdAt,
        name: name.trim(),
        company: company.trim(),
        solution: selectedSolution,
      })
      setName('')
      setCompany('')
      setEmail('')
      setPhone('')
      setMessage('')
      setWebsite('')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : copy.errors.fallback)
    } finally {
      setSubmitting(false)
    }
  }

  const HeadingTag = isStandalonePage ? 'h1' : 'h2'

  return (
    <section
      aria-labelledby="flyo2-contact-heading"
      className={
        isStandalonePage
          ? 'py-8 lg:py-10'
          : 'border-t border-white/[0.08] bg-[#05070A] py-24 lg:py-32'
      }
    >
      <div
        className={
          isStandalonePage
            ? 'grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16'
            : 'mx-auto grid max-w-[1280px] gap-12 px-5 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16 lg:px-8'
        }
      >
        <div className="flex flex-col justify-between gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-400 rtl:normal-case rtl:tracking-normal">
              {copy.eyebrow}
            </p>
            <HeadingTag
              id="flyo2-contact-heading"
              className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {copy.heading}
            </HeadingTag>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">{copy.lead}</p>
          </div>

          <div className="space-y-4 border-t border-white/[0.08] pt-6">
            <a
              href="mailto:Support@flyO2.com"
              className="group flex w-fit items-center gap-3 text-sm font-medium text-slate-200 transition-colors hover:text-sky-300"
            >
              <Mail className="size-4 shrink-0 text-sky-400" aria-hidden="true" />
              <span
                dir="ltr"
                className="font-semibold group-hover:underline group-hover:underline-offset-4"
              >
                Support@flyO2.com
              </span>
            </a>
            <p className="text-xs font-medium text-slate-500">{copy.regionNote}</p>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.09] bg-[#0A0E14] p-6 sm:p-8 lg:p-10">
          {receipt ? (
            <div role="status" className="flex flex-col items-start gap-5 py-4">
              <CheckCircle2 className="size-9 text-sky-400" aria-hidden="true" />
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  {copy.receiptTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {copy.receiptThanks(
                    receipt.name,
                    receipt.company,
                    copy.solutionLabels[receipt.solution],
                  )}
                </p>
                <p className="mt-4 font-mono text-xs font-medium text-sky-300 tabular-nums">
                  {copy.receiptRefPrefix}{' '}
                  <span dir="ltr" className="inline-block">
                    {receipt.reference}
                  </span>
                </p>
              </div>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:Support@flyO2.com?subject=${encodeURIComponent(
                    `Inquiry ${receipt.reference} — ${receipt.company}`,
                  )}`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>{copy.receiptEmailCta}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex h-11 items-center whitespace-nowrap rounded-lg border border-white/15 px-5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10"
                >
                  {copy.receiptResetCta}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field hidden from human users and screen readers */}
              <div
                aria-hidden="true"
                className="pointer-events-none fixed -top-[100vh] left-0 h-px w-px overflow-hidden opacity-0"
              >
                <label htmlFor="flyo2-website">Website</label>
                <input
                  id="flyo2-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="flyo2-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    {copy.labels.name}
                  </label>
                  <input
                    id="flyo2-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={copy.placeholders.name}
                    className="h-11 w-full rounded-lg border border-white/[0.14] bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                  />
                </div>
                <div>
                  <label htmlFor="flyo2-company" className="mb-1.5 block text-xs font-medium text-slate-300">
                    {copy.labels.company}
                  </label>
                  <input
                    id="flyo2-company"
                    type="text"
                    required
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    placeholder={copy.placeholders.company}
                    className="h-11 w-full rounded-lg border border-white/[0.14] bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="flyo2-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    {copy.labels.email}
                  </label>
                  <input
                    id="flyo2-email"
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={copy.placeholders.email}
                    className={`h-11 w-full rounded-lg border border-white/[0.14] bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20 ${
                      isAr ? 'text-right' : ''
                    }`}
                  />
                </div>
                <div>
                  <label htmlFor="flyo2-phone" className="mb-1.5 block text-xs font-medium text-slate-300">
                    {copy.labels.phone}
                  </label>
                  <input
                    id="flyo2-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder={copy.placeholders.phone}
                    className={`h-11 w-full rounded-lg border border-white/[0.14] bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20 ${
                      isAr ? 'text-right' : ''
                    }`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="flyo2-solution" className="mb-1.5 block text-xs font-medium text-slate-300">
                  {copy.labels.solution}
                </label>
                <select
                  id="flyo2-solution"
                  value={selectedSolution}
                  onChange={(event) => onSolutionChange(event.target.value as Flyo2SolutionId)}
                  className="h-11 w-full rounded-lg border border-white/[0.14] bg-[#05070A] px-3.5 text-sm text-white transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                >
                  {(Object.keys(copy.solutionLabels) as Flyo2SolutionId[]).map((id) => (
                    <option key={id} value={id} className="bg-[#0A0E14] text-white">
                      {copy.solutionLabels[id]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="flyo2-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  {copy.labels.message}
                </label>
                <textarea
                  id="flyo2-message"
                  rows={4}
                  value={message}
                  maxLength={1200}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={copy.placeholders.message}
                  className="w-full rounded-lg border border-white/[0.14] bg-[#05070A] p-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-400/40 bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-red-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 text-sm font-semibold text-[#05070A] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:opacity-60 sm:w-auto"
              >
                {submitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? copy.submitBusy : copy.submitIdle}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
