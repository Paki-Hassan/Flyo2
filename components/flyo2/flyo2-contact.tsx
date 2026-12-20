'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, Loader2, Mail } from 'lucide-react'
import { flyo2SolutionLabels, type Flyo2SolutionId } from './flyo2-data'

interface SubmissionReceipt {
  reference: string
  createdAt: string
  name: string
  company: string
  solution: Flyo2SolutionId
}

export function Flyo2Contact({
  selectedSolution,
  prefilledMessage,
  onSolutionChange,
}: {
  selectedSolution: Flyo2SolutionId
  prefilledMessage: string
  onSolutionChange: (value: Flyo2SolutionId) => void
}) {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState(prefilledMessage)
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
      setError('Please enter your full name.')
      return
    }
    if (company.trim().length < 2) {
      setError('Please enter your agency or company name.')
      return
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid work email address.')
      return
    }
    if (phone.trim().length < 6) {
      setError('Please enter a valid phone number.')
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
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Could not submit your request. Please try again.')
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
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Could not submit your request. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="flyo2-contact-heading"
      className="border-t border-white/[0.08] bg-[#05070A] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16 lg:px-8">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <p className="font-mono text-xs font-medium tracking-wide text-sky-400">
              05 · Consultation &amp; onboarding
            </p>
            <h2
              id="flyo2-contact-heading"
              className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]"
            >
              Initiate a scoped briefing for your agency
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
              Share your GDS provider, target domain launch date, or EasyPay requirements. Our
              Riyadh advisory desk replies within one business day.
            </p>
          </div>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <a
              href="mailto:support@flyo2.com"
              className="group flex w-fit items-center gap-3 text-sm font-medium text-slate-200 transition-colors hover:text-sky-300"
            >
              <Mail className="size-4 text-sky-400" aria-hidden="true" />
              <span className="font-mono group-hover:underline group-hover:underline-offset-4">
                support@flyo2.com
              </span>
            </a>
            <p className="font-mono text-xs text-slate-500">
              Riyadh · GCC · Global Travel Agencies
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.09] bg-[#0A0E14] p-6 sm:p-8 lg:p-10">
          {receipt ? (
            <div role="status" className="flex flex-col items-start gap-5 py-4">
              <CheckCircle2 className="size-9 text-sky-400" aria-hidden="true" />
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Briefing request received
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Thank you, {receipt.name}. Your inquiry for{' '}
                  <span className="font-semibold text-white">{receipt.company}</span> regarding{' '}
                  <span className="font-semibold text-white">
                    {flyo2SolutionLabels[receipt.solution]}
                  </span>{' '}
                  has been logged.
                </p>
                <p className="mt-4 font-mono text-xs font-medium text-sky-300 tabular-nums">
                  Reference: {receipt.reference}
                </p>
              </div>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:support@flyo2.com?subject=${encodeURIComponent(
                    `Inquiry ${receipt.reference} — ${receipt.company}`,
                  )}`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Email support@flyo2.com</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex h-11 items-center whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10"
                >
                  Submit another request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="flyo2-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Full name
                  </label>
                  <input
                    id="flyo2-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Tariq Al-Mansoor"
                    className="h-11 w-full rounded-lg border border-white/15 bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                  />
                </div>
                <div>
                  <label htmlFor="flyo2-company" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Agency or company
                  </label>
                  <input
                    id="flyo2-company"
                    type="text"
                    required
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    placeholder="Horizon Travel Group"
                    className="h-11 w-full rounded-lg border border-white/15 bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="flyo2-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Work email
                  </label>
                  <input
                    id="flyo2-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@agency.com"
                    className="h-11 w-full rounded-lg border border-white/15 bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                  />
                </div>
                <div>
                  <label htmlFor="flyo2-phone" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Phone number
                  </label>
                  <input
                    id="flyo2-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    className="h-11 w-full rounded-lg border border-white/15 bg-[#05070A] px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="flyo2-solution" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Solution focus
                </label>
                <select
                  id="flyo2-solution"
                  value={selectedSolution}
                  onChange={(event) => onSolutionChange(event.target.value as Flyo2SolutionId)}
                  className="h-11 w-full rounded-lg border border-white/15 bg-[#05070A] px-3.5 text-sm text-white transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
                >
                  {(Object.keys(flyo2SolutionLabels) as Flyo2SolutionId[]).map((id) => (
                    <option key={id} value={id} className="bg-[#081020] text-white">
                      {flyo2SolutionLabels[id]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="flyo2-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Project brief or monthly volume
                </label>
                <textarea
                  id="flyo2-message"
                  rows={4}
                  value={message}
                  maxLength={1200}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Share your current GDS provider, target launch date, or questions about IATA EasyPay."
                  className="w-full rounded-lg border border-white/15 bg-[#05070A] p-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:border-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/20"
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
                className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 text-sm font-semibold text-[#030712] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:opacity-60 sm:w-auto"
              >
                {submitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? 'Submitting briefing…' : 'Request Discovery Call'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
