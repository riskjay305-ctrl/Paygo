"use client"

import { Button } from "@/components/ui/button"

interface WelcomeScreenProps {
  onContinueToDashboard: () => void
}

export default function WelcomeScreen({ onContinueToDashboard }: WelcomeScreenProps) {
  const handleJoinWhatsApp = () => {
    window.open("https://chat.whatsapp.com/Fhk33zd5cOBLeTJUDC9SSO?s=cl&p=a&iam=2", "_blank")
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_80%_0%,rgba(50,190,255,0.35),transparent_35%),linear-gradient(145deg,#071956,#123fc1_55%,#5422ce)] relative">
      {/* Main content container */}
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-6">
        {/* PAYGO Logo with animation */}
        <div className="mb-7">
          <div className="bg-gradient-to-r from-blue-700 via-violet-600 to-blue-600 rounded-2xl px-8 py-4 shadow-lg">
            <h1
              className="text-white text-2xl font-bold tracking-wide animate-pulse"
              style={{
                textShadow: "2px 2px 6px rgba(0,0,0,0.8)",
                animation: "slideLeftRight 3s ease-in-out infinite",
              }}
            >
              PAYGO
            </h1>
          </div>
        </div>

        <div className="w-full max-w-sm rounded-[28px] border border-white/50 bg-white p-6 text-center shadow-[0_24px_70px_rgba(2,16,80,0.28)]">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Your money, moving forward</p>
          <h2 className="mt-2 text-2xl font-black text-slate-950">Welcome to PAYgO</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">A simpler way to manage your everyday payments, stay on top of your activity, and access PAYgO services.</p>
          <div className="my-5 grid grid-cols-3 gap-2 text-left">
            <div className="rounded-2xl bg-blue-50 p-3"><span className="block text-xs font-bold text-blue-800">Secure</span><span className="mt-1 block text-[10px] text-slate-500">Account access</span></div>
            <div className="rounded-2xl bg-cyan-50 p-3"><span className="block text-xs font-bold text-cyan-800">Simple</span><span className="mt-1 block text-[10px] text-slate-500">Useful services</span></div>
            <div className="rounded-2xl bg-violet-50 p-3"><span className="block text-xs font-bold text-violet-800">Helpful</span><span className="mt-1 block text-[10px] text-slate-500">Support when needed</span></div>
          </div>

          {/* Continue Button */}
          <Button
            onClick={onContinueToDashboard}
            className="w-full h-12 bg-gradient-to-r from-[#123fc1] to-[#5422ce] hover:from-purple-600 hover:to-orange-500 text-white text-base font-medium rounded-xl"
          >
            Continue to Dashboard
          </Button>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center">
        <button
          onClick={handleJoinWhatsApp}
          className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full shadow-lg transition-all"
        >
          <img src="/images/images-20-2819-29.jpeg" alt="WhatsApp" className="h-6 w-6" />
          <span className="font-semibold">Join Group</span>
        </button>
      </div>

      <style jsx>{`
        @keyframes slideLeftRight {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
      `}</style>
    </div>
  )
}
