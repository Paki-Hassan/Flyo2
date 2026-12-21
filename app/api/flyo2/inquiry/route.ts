import { NextResponse } from 'next/server'
import { z } from 'zod'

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
}

const inquiryStore = (globalStore.__flyo2Inquiries ??= [])

function makeReference(): string {
  const random = Math.floor(10000 + Math.random() * 90000)
  return `FLY-${random}`
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const parsed = inquirySchema.safeParse(body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Please check the highlighted fields.'
    return NextResponse.json({ error: firstIssue }, { status: 400 })
  }

  const record: StoredFlyo2Inquiry = {
    reference: makeReference(),
    ...parsed.data,
    createdAt: new Date().toISOString(),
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
