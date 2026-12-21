'use client'

import {
  BellRing,
  CreditCard,
  Layers,
  Plane,
  Play,
  Search,
  Smartphone,
} from 'lucide-react'

export function Flyo2AppPromo({ isAr }: { isAr: boolean }) {
  const stores = [
    {
      name: 'App Store',
      sub: isAr ? 'قريباً على' : 'Coming soon on',
      icon: Smartphone,
    },
    {
      name: 'Google Play',
      sub: isAr ? 'قريباً على' : 'Coming soon on',
      icon: Play,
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
            {stores.map((store) => {
              const Icon = store.icon
              return (
                <div
                  key={store.name}
                  dir="ltr"
                  className="flex select-none items-center gap-3 rounded-xl border border-white/[0.12] bg-[#0B1220]/90 px-3.5 py-2.5 text-left"
                >
                  <Icon
                    className="size-5 shrink-0 text-[#38BDF8]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 leading-tight">
                    <p className="text-[10px] font-medium text-slate-400">{store.sub}</p>
                    <p className="font-display text-sm font-semibold text-white">
                      {store.name}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Column: Realistic Dual Smartphone Hardware Mockup */}
        <div
          dir="ltr"
          aria-hidden="true"
          className="relative flex items-end justify-center pb-0 pt-4 sm:pt-6 lg:col-span-4 lg:justify-end"
        >
          <div className="relative flex items-end justify-center pb-6">
            {/* Back Smartphone (Search Routes Screen) */}
            <div className="relative -me-12 hidden w-[166px] -rotate-6 origin-bottom-right rounded-[30px] border-[3px] border-slate-600/80 bg-gradient-to-b from-[#1A2233] to-[#0B101B] p-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.65)] sm:block">
              {/* Side Power/Volume Buttons */}
              <span className="absolute -left-[4px] top-12 h-5 w-[2px] rounded-l bg-slate-500/80" />
              <span className="absolute -left-[4px] top-19 h-7 w-[2px] rounded-l bg-slate-500/80" />

              {/* Inner Screen */}
              <div className="flex h-[296px] flex-col justify-between overflow-hidden rounded-[23px] bg-[#05080F] px-2.5 pb-2 pt-2">
                <div>
                  {/* Status Bar + Dynamic Island */}
                  <div className="mb-2.5 flex items-center justify-between px-1 text-[8px] font-semibold text-slate-300">
                    <span>9:41</span>
                    <span className="h-[10px] w-11 rounded-full bg-black ring-1 ring-white/10" />
                    <span className="flex items-center gap-0.5">
                      <span className="h-1.5 w-3 rounded-[2px] border border-slate-400/70 p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-emerald-400" />
                      </span>
                    </span>
                  </div>

                  {/* Screen Content */}
                  <div className="space-y-2 text-[9.5px] text-slate-200">
                    <div className="flex items-center justify-between px-0.5 text-[8.5px] text-slate-400">
                      <span className="font-semibold text-white">Flights</span>
                      <span className="text-[#38BDF8]">GDS / NDC</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] p-1 text-center text-[8px]">
                      <span className="rounded-md bg-[#38BDF8]/15 py-0.5 font-semibold text-[#38BDF8]">
                        Round-trip
                      </span>
                      <span className="py-0.5 text-slate-400">One-way</span>
                    </div>
                    <div className="space-y-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2">
                      <div>
                        <p className="text-[7.5px] text-slate-500">From</p>
                        <p className="font-semibold text-white">RUH - Riyadh</p>
                      </div>
                      <div className="h-px bg-white/[0.07]" />
                      <div>
                        <p className="text-[7.5px] text-slate-500">To</p>
                        <p className="font-semibold text-white">DXB - Dubai</p>
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-2 py-1.5 text-[8px] text-slate-400">
                      <span className="font-medium text-slate-200">2 Adults</span> - Economy
                    </div>
                    <div className="flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-[#38BDF8] to-blue-500 py-1.5 text-[9px] font-bold text-[#05070A]">
                      <Search className="size-2.5" />
                      <span>Search Fares</span>
                    </div>
                  </div>
                </div>

                {/* Home Indicator */}
                <div className="mx-auto h-1 w-14 rounded-full bg-white/30" />
              </div>
            </div>

            {/* Front Smartphone (FlyO2 Agency Hub Screen) */}
            <div className="relative z-10 w-[190px] rounded-[34px] border-[3.5px] border-slate-500/90 bg-gradient-to-b from-[#1F293B] via-[#111827] to-[#090D16] p-[7px] shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_24px_rgba(56,189,248,0.12)] sm:w-[196px]">
              {/* Side Hardware Buttons */}
              <span className="absolute -left-[4.5px] top-14 h-5 w-[2.5px] rounded-l bg-slate-400/80" />
              <span className="absolute -left-[4.5px] top-22 h-8 w-[2.5px] rounded-l bg-slate-400/80" />
              <span className="absolute -left-[4.5px] top-32 h-8 w-[2.5px] rounded-l bg-slate-400/80" />
              <span className="absolute -right-[4.5px] top-20 h-11 w-[2.5px] rounded-r bg-slate-400/80" />

              {/* Inner Screen */}
              <div className="flex h-[328px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#05080F] px-3 pb-2.5 pt-2.5">
                <div className="space-y-3">
                  {/* Status Bar + Dynamic Island */}
                  <div className="flex items-center justify-between px-1 text-[8.5px] font-semibold text-slate-200">
                    <span>9:41</span>
                    <span className="flex h-[13px] w-[58px] items-center justify-end rounded-full bg-black px-1.5 ring-1 ring-white/10">
                      <span className="size-1.5 rounded-full bg-slate-800 ring-1 ring-sky-400/30" />
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-[7px] w-3.5 rounded-[2px] border border-slate-300/80 p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-emerald-400" />
                      </span>
                    </span>
                  </div>

                  {/* App Header */}
                  <div className="flex items-center justify-between pt-0.5">
                    <div>
                      <p className="text-[8.5px] font-medium text-slate-400">FlyO2.com</p>
                      <p className="font-display text-[13px] font-bold leading-tight text-white">
                        Agency Hub
                      </p>
                    </div>
                    <span className="rounded-md border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-1.5 py-0.5 text-[8px] font-semibold text-[#38BDF8]">
                      Soon
                    </span>
                  </div>

                  {/* 3 Quick Action Tiles */}
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[8px] font-medium text-slate-300">
                    <div className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.09] bg-white/[0.03] py-2.5">
                      <Plane className="size-3.5 text-[#38BDF8]" />
                      <span>OTA</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.09] bg-white/[0.03] py-2.5">
                      <Layers className="size-3.5 text-[#38BDF8]" />
                      <span>GDS</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-xl border border-white/[0.09] bg-white/[0.03] py-2.5">
                      <CreditCard className="size-3.5 text-[#38BDF8]" />
                      <span>EasyPay</span>
                    </div>
                  </div>

                  {/* Highlight Card */}
                  <div className="rounded-xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#0F1E36] to-[#08101E] p-3">
                    <p className="text-[8px] font-medium text-sky-300">Live BSP Alerts</p>
                    <p className="mt-1 font-display text-xs font-bold leading-snug text-white">
                      Instant PNR Sync
                    </p>
                    <p className="mt-1 text-[8px] leading-snug text-slate-400">
                      Real-time ticketing &amp; settlement status
                    </p>
                  </div>

                  {/* Mini Activity Row */}
                  <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 text-[8px]">
                    <span className="font-medium text-slate-300">RUH - JED</span>
                    <span className="font-semibold text-emerald-400">Confirmed</span>
                  </div>
                </div>

                {/* Bottom Home Indicator Bar */}
                <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-white/35" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
