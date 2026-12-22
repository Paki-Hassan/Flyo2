'use client'

import Image from 'next/image'
import {
  BellRing,
  CreditCard,
  Layers,
  Plane,
  Search,
} from 'lucide-react'

export function Flyo2AppPromo({ isAr }: { isAr: boolean }) {
  const stores = [
    {
      name: 'App Store',
      sub: isAr ? 'قريباً على' : 'Coming soon on',
      icon: '/assets/stores/app-store.jpg',
      alt: 'Apple App Store logo',
    },
    {
      name: 'Google Play',
      sub: isAr ? 'قريباً على' : 'Coming soon on',
      icon: '/assets/stores/google-play.jpg',
      alt: 'Google Play logo',
    },
  ]

  return (
    <section
      aria-label={isAr ? 'تطبيق FlyO2.com للهواتف' : 'FlyO2.com Mobile App'}
      className="relative overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#05070A] to-[#070C15] pt-10 sm:pt-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Heading + Description */}
        <div className="space-y-3 pb-2 text-center sm:space-y-4 lg:col-span-5 lg:pb-12 lg:text-start">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8] rtl:normal-case rtl:tracking-normal">
            <BellRing className="size-3.5" aria-hidden="true" />
            <span>{isAr ? 'قريباً على iOS و Android' : 'Mobile App — Coming Soon'}</span>
          </p>

          <h2 className="font-display text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
            {isAr ? 'احصل على تطبيق FlyO2.com!' : 'Get the FlyO2.com app!'}
          </h2>

          <p className="mx-auto max-w-lg text-sm leading-relaxed text-slate-300 lg:mx-0 sm:text-[15px]">
            {isAr
              ? 'إدارة متكاملة لحجوزات الطيران والفنادق، ومتابعة أوامر GDS، ومراقبة رصيد IATA EasyPay مباشرة من هاتفك بواجهة سريعة وآمنة مصممة لوكالات السفر.'
              : 'Monitor live OTA flight bookings, check GDS ticket queues, and manage IATA EasyPay wallet balances on the go. Built for fast, secure travel agency operations.'}
          </p>
        </div>

        {/* Center Column: Store Previews (Coming Soon, non-clickable) */}
        <div className="flex flex-col items-center lg:col-span-3 lg:items-start lg:pb-12">
          <p className="mb-3 text-sm font-semibold text-white">
            {isAr ? 'قريباً على المتاجر' : 'Coming soon'}
          </p>

          <div className="grid w-full max-w-xs grid-cols-1 gap-2.5 sm:max-w-md sm:grid-cols-2 lg:max-w-[210px] lg:grid-cols-1">
            {stores.map((store) => (
              <div
                key={store.name}
                dir="ltr"
                className="flex select-none items-center gap-3 rounded-xl border border-white/[0.12] bg-[#0B1220]/90 px-3.5 py-2.5 text-left"
              >
                <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden">
                  <Image
                    src={store.icon}
                    alt={store.alt}
                    width={32}
                    height={32}
                    referrerPolicy="no-referrer"
                    className="size-8 object-contain mix-blend-lighten"
                  />
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="text-[10px] font-medium text-slate-400">{store.sub}</p>
                  <p className="font-display text-sm font-semibold text-white">
                    {store.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Authentic iPhone 16 Pro Dual Mockup (1:2.09 ratio) */}
        <div
          dir="ltr"
          aria-hidden="true"
          className="relative flex items-end justify-center pb-8 pt-4 sm:pt-6 lg:col-span-4 lg:justify-end lg:pb-10"
        >
          <div className="relative flex items-end justify-center">
            {/* Back iPhone (Search Routes Screen) */}
            <div className="relative -me-10 hidden h-[318px] w-[152px] shrink-0 origin-bottom-right -rotate-6 rounded-[27px] border-[2px] border-slate-600/80 bg-gradient-to-b from-[#1E2738] via-[#101622] to-[#090D16] p-[3.5px] shadow-[0_20px_50px_rgba(0,0,0,0.7)] sm:block">
              {/* Side Hardware Buttons */}
              <span className="absolute -left-[3px] top-[52px] h-3.5 w-[2px] rounded-l bg-slate-500/80" />
              <span className="absolute -left-[3px] top-[76px] h-6 w-[2px] rounded-l bg-slate-500/80" />
              <span className="absolute -left-[3px] top-[106px] h-6 w-[2px] rounded-l bg-slate-500/80" />

              {/* Inner 19.5:9 Screen */}
              <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] bg-[#05080F] px-2.5 pb-1.5 pt-2">
                <div className="space-y-2">
                  {/* Status Bar + Dynamic Island */}
                  <div className="flex items-center justify-between px-0.5 text-[7px] font-semibold leading-none text-slate-300">
                    <span>9:41</span>
                    <span className="h-[9px] w-[40px] rounded-full bg-black ring-1 ring-white/10" />
                    <span className="h-[6px] w-3 rounded-[1.5px] border border-slate-400/70 p-[1px]">
                      <span className="block h-full w-full rounded-[0.5px] bg-emerald-400" />
                    </span>
                  </div>

                  {/* Screen Content */}
                  <div className="space-y-1.5 pt-0.5 text-[8.5px] text-slate-200">
                    <div className="flex items-center justify-between px-0.5 text-[7.5px] text-slate-400">
                      <span className="font-semibold text-white">Flights</span>
                      <span className="text-[#38BDF8]">GDS / NDC</span>
                    </div>
                    <div className="grid grid-cols-2 gap-0.5 rounded-md border border-white/[0.08] bg-white/[0.03] p-0.5 text-center text-[7px]">
                      <span className="rounded bg-[#38BDF8]/15 py-0.5 font-semibold text-[#38BDF8]">
                        Round-trip
                      </span>
                      <span className="py-0.5 text-slate-400">One-way</span>
                    </div>
                    <div className="space-y-1 rounded-lg border border-white/[0.08] bg-white/[0.03] p-1.5">
                      <div>
                        <p className="text-[6.5px] leading-tight text-slate-500">From</p>
                        <p className="text-[8px] font-semibold leading-tight text-white">RUH - Riyadh</p>
                      </div>
                      <div className="h-px bg-white/[0.07]" />
                      <div>
                        <p className="text-[6.5px] leading-tight text-slate-500">To</p>
                        <p className="text-[8px] font-semibold leading-tight text-white">DXB - Dubai</p>
                      </div>
                    </div>
                    <div className="rounded-md border border-white/[0.08] bg-white/[0.02] px-1.5 py-1 text-[7px] text-slate-400">
                      <span className="font-medium text-slate-200">2 Adults</span> - Economy
                    </div>
                    <div className="flex items-center justify-center gap-1 rounded-md bg-gradient-to-r from-[#38BDF8] to-blue-500 py-1.5 text-[7.5px] font-bold text-[#05070A]">
                      <Search className="size-2.5" />
                      <span>Search Fares</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-1.5 py-1 text-[6.5px]">
                      <span className="text-slate-400">Best Fare</span>
                      <span className="font-semibold text-sky-300">SAR 680</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-white/[0.02] px-1.5 py-1 text-[6.5px]">
                      <span className="text-slate-400">Carrier</span>
                      <span className="font-semibold text-slate-200">SV / EK / FZ</span>
                    </div>
                  </div>
                </div>

                {/* Home Indicator */}
                <div className="mx-auto mt-1 h-[2.5px] w-11 rounded-full bg-white/30" />
              </div>
            </div>

            {/* Front iPhone (FlyO2 Agency Hub Screen) */}
            <div className="relative z-10 h-[354px] w-[170px] shrink-0 rounded-[31px] border-[2.5px] border-slate-400/80 bg-gradient-to-b from-[#253045] via-[#131B2A] to-[#090D16] p-[4px] shadow-[0_24px_60px_rgba(0,0,0,0.88),0_0_26px_rgba(56,189,248,0.12)]">
              {/* Side Hardware Buttons */}
              <span className="absolute -left-[3.5px] top-[58px] h-4 w-[2px] rounded-l bg-slate-400/85" />
              <span className="absolute -left-[3.5px] top-[86px] h-7 w-[2px] rounded-l bg-slate-400/85" />
              <span className="absolute -left-[3.5px] top-[120px] h-7 w-[2px] rounded-l bg-slate-400/85" />
              <span className="absolute -right-[3.5px] top-[94px] h-10 w-[2px] rounded-r bg-slate-400/85" />

              {/* Inner 19.5:9 Screen */}
              <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[25.5px] bg-[#05080F] px-2.5 pb-1.5 pt-2">
                <div className="space-y-2.5">
                  {/* Status Bar + Dynamic Island */}
                  <div className="flex items-center justify-between px-0.5 text-[7.5px] font-semibold leading-none text-slate-200">
                    <span>9:41</span>
                    <span className="flex h-[10.5px] w-[46px] items-center justify-end rounded-full bg-black px-1 ring-1 ring-white/10">
                      <span className="size-1 rounded-full bg-slate-700 ring-1 ring-sky-400/40" />
                    </span>
                    <span className="h-[6.5px] w-3.5 rounded-[1.5px] border border-slate-300/80 p-[1px]">
                      <span className="block h-full w-full rounded-[0.5px] bg-emerald-400" />
                    </span>
                  </div>

                  {/* App Header */}
                  <div className="flex items-center justify-between pt-0.5">
                    <div className="min-w-0">
                      <p className="text-[7px] font-medium leading-tight text-slate-400">
                        FlyO2.com
                      </p>
                      <p className="font-display text-[11.5px] font-bold leading-tight text-white">
                        Agency Hub
                      </p>
                    </div>
                    <span className="shrink-0 rounded border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-1.5 py-[2px] text-[6.5px] font-semibold leading-none text-[#38BDF8]">
                      Soon
                    </span>
                  </div>

                  {/* 3 Compact Quick Action Tiles */}
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[7px] font-medium text-slate-300">
                    <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-white/[0.09] bg-white/[0.03] py-2">
                      <Plane className="size-3 text-[#38BDF8]" />
                      <span className="leading-none">OTA</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-white/[0.09] bg-white/[0.03] py-2">
                      <Layers className="size-3 text-[#38BDF8]" />
                      <span className="leading-none">GDS</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-white/[0.09] bg-white/[0.03] py-2">
                      <CreditCard className="size-3 text-[#38BDF8]" />
                      <span className="leading-none">EasyPay</span>
                    </div>
                  </div>

                  {/* Highlight Card */}
                  <div className="rounded-lg border border-[#38BDF8]/25 bg-gradient-to-br from-[#0F1E36] to-[#08101E] p-2.5">
                    <p className="text-[6.5px] font-medium leading-tight text-sky-300">
                      Live BSP Alerts
                    </p>
                    <p className="mt-1 font-display text-[10.5px] font-bold leading-tight text-white">
                      Instant PNR Sync
                    </p>
                    <p className="mt-1 text-[7px] leading-snug text-slate-400">
                      Real-time ticketing &amp; settlement status
                    </p>
                  </div>

                  {/* Activity Rows */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1.5 text-[7px]">
                      <span className="font-medium text-slate-200">RUH - JED</span>
                      <span className="font-semibold text-emerald-400">Confirmed</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1.5 text-[7px]">
                      <span className="font-medium text-slate-200">DXB - LHR</span>
                      <span className="font-semibold text-[#38BDF8]">Issued</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1.5 text-[7px]">
                      <span className="font-medium text-slate-200">EasyPay BSP</span>
                      <span className="font-semibold text-slate-300">Active</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Home Indicator Bar */}
                <div className="mx-auto mt-1 h-[3px] w-12 rounded-full bg-white/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
