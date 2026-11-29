"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Volume2, ClipboardCheck, ShieldAlert } from "lucide-react"
import { useState, useRef } from "react"

interface BuyPayIdScreenProps {
  userName: string
  userEmail: string
  onBack: () => void
}

export default function BuyPayIdScreen({ userName, userEmail, onBack }: BuyPayIdScreenProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [showMessage, setShowMessage] = useState(false)
  const [showWarning, setShowWarning] = useState(false)
  const [isUnderstanding, setIsUnderstanding] = useState(false)
  const [showPaymentPage, setShowPaymentPage] = useState(false)
  const [showPaymentDetails, setShowPaymentDetails] = useState(false)
  const [uploadedReceipt, setUploadedReceipt] = useState<File | null>(null)
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false)
  const [showPaymentNotReceived, setShowPaymentNotReceived] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [paymentReference, setPaymentReference] = useState("")
  const [paymentReviewTime, setPaymentReviewTime] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const paymentDetails = {
    bankName: "Sterling Bank",
    accountNumber: "0151197698",
    accountName: "EL...CY...OB (PAYgO LIMITED)",
  }

  const handlePay = () => {
    setIsProcessing(true)
    setShowMessage(true)

    setTimeout(() => {
      setIsProcessing(false)
      setShowMessage(false)
      setShowWarning(true)
    }, 6000)
  }

  const playVoiceNote = () => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(
        "Dear User, kindly be warned: we are not accepting payment from OPay or PalmPay MFB. Do not make payment from either of these platforms. Payments from OPay and PalmPay MFB will not be accepted.",
      )
      utterance.rate = 0.8
      utterance.pitch = 1
      speechSynthesis.speak(utterance)
    }
  }

  const handleUnderstand = () => {
    setIsUnderstanding(true)

    setTimeout(() => {
      setIsUnderstanding(false)
      setShowWarning(false)
      setShowPaymentDetails(true)
    }, 400)
  }

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedReceipt(file)
    }
  }

  const handleMadePayment = () => {
    setPaymentReference(`REV-${Date.now().toString(36).toUpperCase()}`)
    setPaymentReviewTime(new Date().toLocaleString())
    setShowPaymentDetails(false)
    setShowPaymentNotReceived(true)
  }

  if (showPaymentNotReceived) {
    return (
      <div className="min-h-screen bg-[#f4f7ff]">
        <div className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 py-6">
          <div className="flex items-center space-x-4 mb-4">
            <Button onClick={onBack} variant="ghost" size="icon" className="text-white hover:bg-purple-500">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-white text-xl font-semibold">Payment Review</h1>
          </div>
        </div>

        <div className="px-4 py-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg max-w-sm mx-auto">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700"><ClipboardCheck className="h-7 w-7" /></div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">PAYgO transaction</p>
              <h2 className="mt-1 text-2xl font-black text-slate-950">Payment review</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">You marked this payment as sent. No live payment-provider confirmation is connected here, so its status remains pending and unverified.</p>
            </div>

            <div className="mb-5 space-y-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm">
              <div className="flex justify-between gap-4"><span className="text-slate-500">Review reference</span><span className="text-right font-semibold text-slate-900">{paymentReference || "Not available"}</span></div>
              <p className="text-xs leading-relaxed text-slate-500">This is an app review ID, not a bank or payment-provider transaction reference.</p>
              <div className="flex justify-between gap-4"><span className="text-slate-500">Amount</span><span className="font-bold text-slate-900">₦10,050.00</span></div>
              <div className="flex justify-between gap-4"><span className="text-slate-500">Marked as sent</span><span className="text-right font-medium text-slate-900">{paymentReviewTime || "Not available"}</span></div>
              <div className="flex justify-between gap-4"><span className="text-slate-500">Payment method</span><span className="font-medium text-slate-900">Bank transfer</span></div>
              <div className="flex justify-between gap-4"><span className="text-slate-500">Payment instructions list</span><span className="font-medium text-slate-900">₦10,150.00</span></div>
              <div className="flex justify-between gap-4"><span className="text-slate-500">Status</span><span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">PENDING</span></div>
            </div>
            <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">The order summary lists ₦10,050.00, while the payment instructions list ₦10,150.00. Contact support to confirm the correct amount. If you have already paid, don&apos;t repeat the payment while this review is pending. Your balance will only change after payment verification.</div>
            <Button onClick={onBack} className="w-full bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] py-3 font-semibold text-white">Return to Dashboard</Button>

            <div className="text-center text-gray-500 text-sm mt-4">PAYgO Financial Limited</div>
          </div>
        </div>
      </div>
    )
  }

  if (showPaymentPage) {
    return (
      <div className="min-h-screen bg-[#f4f7ff]">
        <div className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 py-6">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              onClick={() => setShowPaymentPage(false)}
              variant="ghost"
              size="icon"
              className="text-white hover:bg-purple-500"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-white text-xl font-semibold">Select Payment Method</h1>
          </div>
        </div>

        <div className="px-4 py-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg max-w-md mx-auto">
            <h2 className="text-gray-800 text-lg font-semibold mb-6 text-center">Choose Your Bank</h2>

            <div className="space-y-3">
              {["Access Bank", "First Bank", "GTBank", "Zenith Bank", "Kuda", "Moniepoint", "Palmpay"].map((bank) => (
                <Button
                  key={bank}
                  variant="outline"
                  className="w-full justify-start p-4 h-auto border-2 hover:border-purple-500 hover:bg-purple-50 bg-transparent"
                >
                  <span className="text-gray-700 font-medium">{bank}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (showPaymentDetails) {
    return (
      <div className="min-h-screen bg-[#f4f7ff]">
        <div className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 py-6">
          <div className="flex items-center space-x-4 mb-4">
            <Button onClick={onBack} variant="ghost" size="icon" className="text-white hover:bg-purple-500">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-white text-xl font-semibold">Account Details</h1>
          </div>
        </div>

        <div className="px-4 py-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg max-w-sm mx-auto">
            <h2 className="text-gray-800 text-lg font-semibold mb-6 text-center">Payment Account Details</h2>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg border">
                <label className="text-gray-600 text-sm font-medium block mb-2">Bank Name</label>
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 font-semibold">{paymentDetails.bankName}</span>
                  <Button
                    onClick={() => handleCopy(paymentDetails.bankName, "bankName")}
                    variant="ghost"
                    size="sm"
                    className="text-purple-600 hover:bg-purple-50"
                  >
                    {copiedField === "bankName" ? "✓ Copied" : "Copy"}
                  </Button>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border">
                <label className="text-gray-600 text-sm font-medium block mb-2">Account Number</label>
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 font-semibold">{paymentDetails.accountNumber}</span>
                  <Button
                    onClick={() => handleCopy(paymentDetails.accountNumber, "accountNumber")}
                    variant="ghost"
                    size="sm"
                    className="text-purple-600 hover:bg-purple-50"
                  >
                    {copiedField === "accountNumber" ? "✓ Copied" : "Copy"}
                  </Button>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border">
                <label className="text-gray-600 text-sm font-medium block mb-2">Account Name</label>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-1">
                    <span className="text-gray-800 font-semibold">E...C....O</span>
                    <span className="text-gray-600 text-xs">(PAYgO LIMITED Agent)</span>
                  </div>
                  <Button
                    onClick={() => handleCopy(paymentDetails.accountName, "accountName")}
                    variant="ghost"
                    size="sm"
                    className="text-purple-600 hover:bg-purple-50"
                  >
                    {copiedField === "accountName" ? "✓ Copied" : "Copy"}
                  </Button>
                </div>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <label className="text-gray-600 text-sm font-medium block mb-2">Amount in payment instructions</label>
                <span className="text-orange-600 font-bold text-lg">₦10,150.00</span>
              </div>
              <p role="note" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">This differs from the ₦10,050.00 order summary. Contact support to confirm the correct amount before paying.</p>
            </div>

            <div className="mb-6">
              <label className="text-gray-600 text-sm font-medium block mb-2">Upload Payment Receipt</label>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              <Button
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
                className="w-full border-dashed border-2 border-gray-300 hover:border-purple-500 hover:bg-purple-50 bg-transparent py-6"
              >
                {uploadedReceipt ? (
                  <span className="text-green-600">✓ {uploadedReceipt.name}</span>
                ) : (
                  <span className="text-gray-600">📎 Upload Receipt</span>
                )}
              </Button>
            </div>

            <Button
              onClick={handleMadePayment}
              disabled={!uploadedReceipt}
              className="w-full bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] hover:from-purple-700 hover:to-orange-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              I'VE MADE PAYMENT
            </Button>

            <div className="text-center text-gray-500 text-sm mt-4">PAYgO Financial Limited</div>
          </div>
        </div>
      </div>
    )
  }

  if (showWarning) {
    return (
      <main className="min-h-screen bg-slate-50">
        <header className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 py-5 text-white">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <Button onClick={onBack} variant="ghost" size="icon" aria-label="Back" className="text-white hover:bg-white/15">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">PAYgO payment notice</p>
              <h1 className="text-xl font-bold">Payment Warning</h1>
            </div>
          </div>
        </header>

        <section className="px-4 py-8 sm:py-12">
          <div className="mx-auto max-w-md rounded-[28px] border border-amber-100 bg-white p-5 shadow-[0_20px_60px_rgba(39,50,89,0.12)] sm:p-7">
            <div className="mb-5 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800"><ShieldAlert className="h-6 w-6" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-800">Important security notice</p>
                <h2 className="mt-1 text-lg font-black leading-tight">Use an accepted payment source</h2>
              </div>
            </div>

            <p className="text-sm leading-6 text-slate-700">
              Dear customer, payments from OPay and PalmPay MFB are not accepted for this transaction. Do not transfer from either platform; payments from these sources will not be accepted.
            </p>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Before you continue</p>
              <p className="mt-1 text-sm leading-5 text-slate-700">Confirm your payment source is eligible. If you have already sent money from OPay or PalmPay MFB, contact support before making another payment.</p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button onClick={playVoiceNote} variant="outline" className="flex-1 border-slate-200 bg-white text-slate-700 hover:bg-slate-50">
                <Volume2 className="mr-2 h-4 w-4" />Listen to warning
              </Button>
              <Button onClick={handleUnderstand} disabled={isUnderstanding} className="flex-1 bg-gradient-to-r from-[#123fc1] to-[#5422ce] font-bold text-white hover:opacity-95">
                {isUnderstanding ? "Continuing…" : "I understand"}
              </Button>
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">PAYgO Limited · Payment conditions apply</p>
          </div>
        </section>
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-[#f4f7ff]">
      <div className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 py-6">
        <div className="flex items-center space-x-4 mb-4">
          <Button onClick={onBack} variant="ghost" size="icon" className="text-white hover:bg-purple-500">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-white text-xl font-semibold">Buy PAY ID</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg max-w-md mx-auto">
          <h2 className="text-gray-800 text-lg font-semibold mb-6 text-center">Payment Details</h2>

          <div className="space-y-4 mb-8">
            <div>
              <label className="text-gray-600 text-sm font-medium">User Name</label>
              <div className="mt-1 p-3 bg-gray-50 rounded-lg border">
                <span className="text-gray-800">{userName}</span>
              </div>
            </div>

            <div>
              <label className="text-gray-600 text-sm font-medium">Email</label>
              <div className="mt-1 p-3 bg-gray-50 rounded-lg border">
                <span className="text-gray-800">{userEmail}</span>
              </div>
            </div>

            <div>
              <label className="text-gray-600 text-sm font-medium">Amount</label>
              <div className="mt-1 p-3 bg-gray-50 rounded-lg border">
                <span className="text-gray-800 font-semibold">₦10,050.00</span>
              </div>
            </div>
          </div>

          {showMessage && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-blue-800 text-sm">Preparing Payment Account...</span>
              </div>
            </div>
          )}

          <Button
            onClick={handlePay}
            disabled={isProcessing}
            className="w-full bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] hover:from-purple-700 hover:to-orange-600 text-white py-3 rounded-lg font-semibold"
          >
            {isProcessing ? "Processing..." : "PAY"}
          </Button>

          <div className="text-center text-gray-500 text-sm mt-4">PAYgO Financial Limited</div>
        </div>
      </div>
    </div>
  )
}
