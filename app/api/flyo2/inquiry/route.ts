import { NextResponse } from 'next/server'
import { z } from 'zod'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5
const MAX_TRACKED_CLIENTS = 1000

const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  company: z.string().trim().min(2, 'Please enter your agency or company name.').max(140),
  email: z.string().trim().email('Please enter a valid work email address.').max(180),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.').max(40),
  solution: z.enum([
    'custom-ota',
    'digital-marketing',
    'gds-incentives',
    'gds-workflow',
    'iata-easypay',
    'other',
  ]),
  message: z.string().trim().max(1200).optional().default(''),
  website: z.string().max(200).optional().default(''),
})

export interface StoredFlyo2Inquiry {
  reference: string
  name: string
  company: string
  email: string
  phone: string
  solution: z.infer<typeof inquirySchema>['solution']
  message: string
  createdAt: string
}

const globalStore = globalThis as typeof globalThis & {
  __flyo2Inquiries?: StoredFlyo2Inquiry[]
  __flyo2InquiryRateLimits?: Map<string, number[]>
}

const inquiryStore = (globalStore.__flyo2Inquiries ??= [])
const rateLimitStore = (globalStore.__flyo2InquiryRateLimits ??= new Map<string, number[]>())

function makeReference(): string {
  const random = Math.floor(10000 + Math.random() * 90000)
  return `FLY-${random}`
}

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) {
    const firstHop = forwardedFor.split(',')[0]?.trim()
    if (firstHop) return firstHop.slice(0, 64)
  }
  const realIp = request.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp.slice(0, 64)
  return 'unknown'
}

function checkRateLimit(clientKey: string, now: number): { allowed: boolean; retryAfterSec: number } {
  const windowStart = now - RATE_LIMIT_WINDOW_MS

  if (rateLimitStore.size > MAX_TRACKED_CLIENTS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart)
      if (active.length === 0) {
        rateLimitStore.delete(key)
      } else {
        rateLimitStore.set(key, active)
      }
    }
    if (rateLimitStore.size > MAX_TRACKED_CLIENTS) {
      const oldestKey = rateLimitStore.keys().next().value
      if (oldestKey !== undefined) {
        rateLimitStore.delete(oldestKey)
      }
    }
  }

  const recent = (rateLimitStore.get(clientKey) ?? []).filter((ts) => ts > windowStart)
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = recent[0] ?? now
    const retryAfterMs = Math.max(1000, oldestInWindow + RATE_LIMIT_WINDOW_MS - now)
    rateLimitStore.set(clientKey, recent)
    return { allowed: false, retryAfterSec: Math.ceil(retryAfterMs / 1000) }
  }

  recent.push(now)
  rateLimitStore.set(clientKey, recent)
  return { allowed: true, retryAfterSec: 0 }
}

export async function POST(request: Request) {
  const now = Date.now()
  const clientKey = getClientKey(request)
  const rateLimit = checkRateLimit(clientKey, now)

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes and try again.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(rateLimit.retryAfterSec),
        },
      },
    )
  }

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  // Honeypot check: silently accept without persisting if bots fill the hidden field
  const rawWebsite = (body as Record<string, unknown>).website
  if (typeof rawWebsite === 'string' && rawWebsite.trim().length > 0) {
    return NextResponse.json(
      {
        reference: makeReference(),
        createdAt: new Date(now).toISOString(),
        message: 'Your consultation request has been received.',
      },
      { status: 201 },
    )
  }

  const parsed = inquirySchema.safeParse(body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Please check the highlighted fields.'
    return NextResponse.json({ error: firstIssue }, { status: 400 })
  }

  const { website: _honeypot, ...inquiryData } = parsed.data
  void _honeypot

  const record: StoredFlyo2Inquiry = {
    reference: makeReference(),
    ...inquiryData,
    createdAt: new Date(now).toISOString(),
  }

  inquiryStore.unshift(record)
  if (inquiryStore.length > 200) {
    inquiryStore.length = 200
  }

  return NextResponse.json(
    {
      reference: record.reference,
      createdAt: record.createdAt,
      message: 'Your consultation request has been received.',
    },
    { status: 201 },
  )
}
