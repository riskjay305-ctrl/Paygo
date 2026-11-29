"use client"

import { ArrowLeft, ArrowUpRight, Clapperboard, CreditCard, Gift, Smartphone, Wifi, Users, Sparkles, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ServicesScreenProps {
  onBack: () => void
  onBuyPayId: () => void
  onTransfer: () => void
  onAirtime: () => void
  onData: () => void
  onWatch: () => void
  onGroup: () => void
  onEarnMore: () => void
  onUpgrade: () => void
}

export default function ServicesScreen({ onBack, onBuyPayId, onTransfer, onAirtime, onData, onWatch, onGroup, onEarnMore, onUpgrade }: ServicesScreenProps) {
  const services = [
    { title: "Bank transfer", description: "Send money to a financial institution", icon: ArrowUpRight, action: onTransfer, tone: "text-blue-700 bg-blue-50" },
    { title: "Buy PAY ID", description: "Access PAYgO account services", icon: CreditCard, action: onBuyPayId, tone: "text-violet-700 bg-violet-50" },
    { title: "Airtime", description: "Top up a mobile line", icon: Smartphone, action: onAirtime, tone: "text-orange-700 bg-orange-50" },
    { title: "Data", description: "Purchase a mobile data bundle", icon: Wifi, action: onData, tone: "text-cyan-700 bg-cyan-50" },
    { title: "Watch", description: "Explore PAYgO watch content", icon: Clapperboard, action: onWatch, tone: "text-pink-700 bg-pink-50" },
    { title: "Earn more", description: "See available earning options", icon: Gift, action: onEarnMore, tone: "text-amber-700 bg-amber-50" },
    { title: "Upgrade", description: "Explore account upgrade options", icon: Crown, action: onUpgrade, tone: "text-indigo-700 bg-indigo-50" },
    { title: "PAYgO community", description: "Connect with the PAYgO community", icon: Users, action: onGroup, tone: "text-emerald-700 bg-emerald-50" },
  ]

  return (
    <main className="min-h-screen bg-[#f4f7ff] pb-8">
      <header className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 pb-7 pt-5 text-white">
        <div className="mx-auto max-w-2xl">
          <Button onClick={onBack} variant="ghost" size="icon" aria-label="Back to dashboard" className="mb-4 text-white hover:bg-white/15"><ArrowLeft className="h-5 w-5" /></Button>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200"><Sparkles className="h-3.5 w-3.5" /> PAYgO</p>
          <h1 className="mt-2 text-3xl font-black">Services</h1>
          <p className="mt-1 text-sm text-blue-100">Everything available to you, in one place.</p>
        </div>
      </header>
      <section className="mx-auto max-w-2xl px-4 py-5">
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map(({ title, description, icon: Icon, action, tone }) => (
            <button key={title} onClick={action} className="group flex min-h-24 items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-[0_8px_24px_rgba(33,60,130,0.07)] transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_32px_rgba(33,60,130,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}><Icon className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1"><span className="block font-bold text-slate-900">{title}</span><span className="mt-1 block text-xs text-slate-500">{description}</span></span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}
