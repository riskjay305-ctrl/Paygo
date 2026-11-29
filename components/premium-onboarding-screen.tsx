"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PremiumOnboardingScreenProps {
  onSkip: () => void
  onGetStarted: () => void
}

const screens = [
  {
    title: "Welcome to PAYgO LIMITED",
    description: "Manage your finances securely with fast, simple digital payments.",
    illustration: (
      <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
        <svg className="w-8 h-8 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 11h6M9 15h6" />
        </svg>
      </div>
    ),
  },
  {
    title: "Secure Wallet & Transfers",
    description: "Send money, manage wallet, and enjoy secure transactions.",
    illustration: (
      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
        <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L15 10H23L17 15L19 23L12 18L5 23L7 15L1 10H9L12 2Z" />
        </svg>
      </div>
    ),
  },
  {
    title: "Buy & Activate PAY ID",
    description: "Unlock premium features, rewards, and exclusive services.",
    illustration: (
      <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
        <svg className="w-8 h-8 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      </div>
    ),
  },
  {
    title: "Everything is Ready",
    description: "Your account is ready. Tap Get Started to access your Dashboard.",
    illustration: (
      <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
        <svg className="w-8 h-8 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
    ),
  },
]

export default function PremiumOnboardingScreen({ onSkip, onGetStarted }: PremiumOnboardingScreenProps) {
  const [currentScreen, setCurrentScreen] = useState(0)

  const handleNext = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1)
    } else {
      onGetStarted()
    }
  }

  const handleBack = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1)
    }
  }

  const handleSkip = () => {
    onSkip()
  }

  const handleGetStarted = () => {
    onGetStarted()
  }

  const screen = screens[currentScreen]
  const isLastScreen = currentScreen === screens.length - 1

  return (
    <div className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#101a3b] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(68,93,229,0.4),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(24,193,165,0.18),transparent_40%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full border border-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-[38%] h-48 w-48 rounded-full border border-white/10" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-lg font-black text-[#18265c] shadow-lg shadow-black/20">P</div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-[0.18em]">PAYgO</p>
            <p className="mt-1 text-[9px] font-semibold tracking-[0.24em] text-blue-200">LIMITED</p>
          </div>
        </div>
        <p className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-blue-200 sm:block">Your financial space</p>
      </header>

      {/* Content Area - Ultra Compact Layout */}
      <main className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-5 pb-28 pt-4 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:pb-12">
        <section className="mx-auto w-full max-w-xl animate-fade-in text-center lg:mx-0 lg:text-left">
          <p className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-100">
            Account setup <span className="mx-2 text-white/40">/</span> {String(currentScreen + 1).padStart(2, "0")} of {String(screens.length).padStart(2, "0")}
          </p>
          {/* Illustration - Small size */}
          <div className="mb-5 flex justify-center lg:hidden" aria-hidden="true">{screen.illustration}</div>
          {/* Title - Compact font size */}
          <h1 className="mb-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">{screen.title}</h1>
          {/* Description - Small font with tight spacing */}
          <p className="mx-auto max-w-md text-sm leading-6 text-blue-100/80 sm:text-base lg:mx-0">{screen.description}</p>

          {/* Page Indicator - Tight spacing */}
          <div className="mt-7 flex justify-center gap-2 lg:justify-start" role="group" aria-label={`Onboarding step ${currentScreen + 1} of ${screens.length}`}>
            {screens.map((_, index) => (
              <span
                key={index}
                aria-current={index === currentScreen ? "step" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === currentScreen ? "w-9 bg-teal-300" : "w-2 bg-white/30"}`}
              />
            ))}
          </div>
        </section>

        <div className="hidden min-h-64 items-center justify-center lg:flex">
          <div className="grid h-56 w-56 place-items-center rounded-[2.5rem] border border-white/15 bg-white/[0.07] shadow-2xl shadow-black/20 backdrop-blur-sm [&>div]:!h-28 [&>div]:!w-28 [&>div]:!rounded-[2rem] [&_svg]:!h-12 [&_svg]:!w-12">
            {screen.illustration}
          </div>
        </div>
      </main>

      {/* Fixed Bottom Navigation - Compact */}
      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#101a3b]/90 px-4 py-3 backdrop-blur-xl sm:px-8 sm:py-4 lg:static lg:border-0 lg:bg-transparent lg:px-8 lg:pb-7">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
          {/* Back Button */}
          <button
            type="button"
            onClick={handleBack}
            disabled={currentScreen === 0}
            aria-label="Previous onboarding step"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="rounded-xl px-4 py-3 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
          >
            Skip
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={isLastScreen ? handleGetStarted : handleNext}
            className="flex min-w-36 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:brightness-110"
          >
            {isLastScreen ? "Get Started" : "Continue"}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Get Started Button - Last Screen */}
        </div>
      </footer>
    </div>
  )
}
