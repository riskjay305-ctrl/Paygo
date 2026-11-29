"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Check, ChevronDown } from "lucide-react"
import { useState } from "react"

interface TransferScreenProps {
  onBack: () => void
  onSuccess?: (details: any) => void
  userBalance?: number
}

export default function TransferScreen({ onBack, onSuccess, userBalance = 180000 }: TransferScreenProps) {
  const [selectedBank, setSelectedBank] = useState("")
  const [showInstitutionPicker, setShowInstitutionPicker] = useState(false)
  const [institutionQuery, setInstitutionQuery] = useState("")
  const institutions = [
    { name: "Access Bank", category: "Traditional banks", mark: "A", color: "#f58220" },
    { name: "First Bank of Nigeria", category: "Traditional banks", mark: "F", color: "#073e80" },
    { name: "UBA", category: "Traditional banks", mark: "UBA", color: "#d71920" },
    { name: "GTBank", category: "Traditional banks", mark: "GT", color: "#ed1c24" },
    { name: "Zenith Bank", category: "Traditional banks", mark: "Z", color: "#ed1c24" },
    { name: "Fidelity Bank", category: "Traditional banks", mark: "F", color: "#00529b" },
    { name: "FCMB", category: "Traditional banks", mark: "FC", color: "#6d2c91" },
    { name: "Wema Bank", category: "Traditional banks", mark: "W", color: "#6d2c91" },
    { name: "Polaris Bank", category: "Traditional banks", mark: "P", color: "#542583" },
    { name: "Stanbic IBTC", category: "Traditional banks", mark: "S", color: "#006341" },
    { name: "Sterling Bank", category: "Traditional banks", mark: "S", color: "#e31b54" },
    { name: "Union Bank", category: "Traditional banks", mark: "U", color: "#0072bc" },
    { name: "Ecobank Nigeria", category: "Traditional banks", mark: "E", color: "#006b4f" },
    { name: "OPay", category: "Fintech & digital banking", mark: "O", color: "#00a95c" },
    { name: "PalmPay", category: "Fintech & digital banking", mark: "P", color: "#6b2d91" },
    { name: "Moniepoint", category: "Fintech & digital banking", mark: "M", color: "#e91e63" },
    { name: "Kuda MFB", category: "Fintech & digital banking", mark: "K", color: "#40196d" },
    { name: "Paga", category: "Fintech & digital banking", mark: "P", color: "#f7941d" },
    { name: "VBank", category: "Fintech & digital banking", mark: "V", color: "#5637c8" },
    { name: "ALAT by Wema", category: "Fintech & digital banking", mark: "A", color: "#f23887" },
    { name: "Carbon", category: "Fintech & digital banking", mark: "C", color: "#101820" },
    { name: "FairMoney", category: "Fintech & digital banking", mark: "F", color: "#00a8a8" },
    { name: "VFD MFB", category: "Fintech & digital banking", mark: "V", color: "#4b286d" },
    { name: "Firstmonie Wallet", category: "Fintech & digital banking", mark: "1", color: "#073e80" },
  ]
  const filteredInstitutions = institutions.filter(({ name }) => name.toLowerCase().includes(institutionQuery.toLowerCase()))
  const [accountNumber, setAccountNumber] = useState("")
  const [accountName, setAccountName] = useState("")
  const [amount, setAmount] = useState("")
  const [payIdCode, setPayIdCode] = useState("")
  const [showCodeInput, setShowCodeInput] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [payIdError, setPayIdError] = useState("")


  const handleSubmit = () => {
    if (selectedBank && accountNumber && accountName && amount) {
      setShowCodeInput(true)
    }
  }

  const handlePayIdSubmit = () => {
    if (payIdCode === "PAY_ID2025_CO_T4DPAY_648Fg") {
      setIsProcessing(true)
      setPayIdError("")

      setTimeout(() => {
        setIsProcessing(false)
        if (onSuccess) {
          onSuccess({
            type: "Bank Transfer",
            bank: selectedBank,
            accountNumber,
            accountName,
            amount: Number.parseFloat(amount),
            transactionId: `TXN${Date.now()}`,
            status: "Successful",
            payIdCode: payIdCode,
          })
        }
        setPayIdCode("")
        setShowCodeInput(false)
      }, 6000)
    } else {
      setPayIdError("Invalid PAY ID CODE. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f7ff]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 py-4">
        <div className="flex items-center space-x-4 mb-4">
          <Button onClick={onBack} variant="ghost" size="icon" className="text-white hover:bg-purple-500">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-white text-xl font-semibold">Transfer</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-5">
        <div className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-[0_16px_40px_rgba(33,60,130,0.12)] max-w-md mx-auto">
          <h2 className="text-gray-800 text-lg font-semibold mb-6 text-center">
            {showCodeInput ? "Verify Transfer" : "Bank Transfer Details"}
          </h2>

          {!showCodeInput ? (
            <div className="space-y-6">
              {/* Bank Selection */}
              <div>
                <label className="text-gray-600 text-sm font-medium">Select Bank</label>
                <button type="button" onClick={() => setShowInstitutionPicker(true)} aria-haspopup="dialog" aria-expanded={showInstitutionPicker} className="mt-1 flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                  <span className={selectedBank ? "font-semibold text-slate-800" : "text-slate-400"}>{selectedBank || "Choose your bank"}</span>
                  <ChevronDown className="h-4 w-4 text-slate-500" />
                </button>
                <p className="mt-1.5 text-xs text-slate-500">Select the recipient&apos;s financial institution.</p>
              </div>

              {/* Account Number */}
              <div>
                <label className="text-gray-600 text-sm font-medium">Account Number</label>
                <Input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Enter account number"
                  className="mt-1"
                />
              </div>

              {/* Account Name */}
              <div>
                <label className="text-gray-600 text-sm font-medium">Account Name</label>
                <Input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="Enter account name"
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-gray-600 text-sm font-medium">Amount</label>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="mt-1"
                />
              </div>

              {/* Available Balance Display */}
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-purple-600 text-sm font-medium">Available Balance</p>
                <p className="text-purple-800 text-xl font-bold">₦{userBalance.toLocaleString()}.00</p>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!selectedBank || !accountNumber || !accountName || !amount}
                className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white py-3 rounded-lg font-semibold"
              >
                PROCEED
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-gray-800 mb-2">Transfer Summary</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bank:</span>
                    <span className="font-medium">{selectedBank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account:</span>
                    <span className="font-medium">{accountNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-medium">{accountName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-medium text-purple-600">₦{amount}</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                <p className="text-purple-800 text-sm text-center">Enter your PAY ID CODE to complete the transfer</p>
              </div>

              <div>
                <label className="text-gray-600 text-sm font-medium">PAY ID CODE</label>
                <input
                  type="password"
                  placeholder="Enter your secure PAY ID CODE"
                  value={payIdCode}
                  onChange={(e) => {
                    setPayIdCode(e.target.value)
                    setPayIdError("")
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition mt-2"
                />
                <p className="text-xs text-gray-500 mt-2">Secured field - content is hidden</p>
                {payIdError && <p className="text-xs text-red-500 mt-2 font-medium">{payIdError}</p>}
              </div>

              {isProcessing && (
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
                    <span className="text-purple-800 text-sm">Processing transfer...</span>
                  </div>
                </div>
              )}

              <Button
                onClick={handlePayIdSubmit}
                disabled={!payIdCode || isProcessing}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 rounded-lg font-semibold"
              >
                {isProcessing ? "Processing..." : "Complete Transfer"}
              </Button>
            </div>
          )}
        </div>
      </div>
      {showInstitutionPicker && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setShowInstitutionPicker(false)}>
          <section role="dialog" aria-modal="true" aria-labelledby="institution-picker-title" onClick={(event) => event.stopPropagation()} className="max-h-[92dvh] w-full max-w-2xl overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px]">
            <div className="flex items-start justify-between bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-5 py-5 text-white">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">PAYgO transfer</p><h2 id="institution-picker-title" className="mt-1 text-xl font-black">Choose institution</h2><p className="mt-1 text-xs text-blue-100">Select the recipient&apos;s bank or wallet</p></div>
              <button type="button" onClick={() => setShowInstitutionPicker(false)} aria-label="Close institution picker" className="rounded-full bg-white/15 px-3 py-1 text-xl leading-none hover:bg-white/25">×</button>
            </div>
            <div className="max-h-[calc(92dvh-92px)] overflow-y-auto p-4 sm:p-5">
              <label className="mb-5 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3"><Search className="h-4 w-4 shrink-0 text-slate-400" /><input value={institutionQuery} onChange={(event) => setInstitutionQuery(event.target.value)} placeholder="Search bank or fintech" className="h-11 w-full bg-transparent text-sm outline-none" /></label>
              {["Traditional banks", "Fintech & digital banking"].map((category) => {
                const options = filteredInstitutions.filter((institution) => institution.category === category)
                if (!options.length) return null
                return <div key={category} className="mb-5"><h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">{category}</h3><div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">{options.map((institution) => <button key={institution.name} type="button" onClick={() => { setSelectedBank(institution.name); setShowInstitutionPicker(false); setInstitutionQuery("") }} className={`group flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-2xl border p-2 text-center transition duration-150 active:scale-95 ${selectedBank === institution.name ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100" : "border-slate-100 bg-white shadow-[0_5px_16px_rgba(26,50,100,0.08)] hover:-translate-y-0.5 hover:border-blue-200"}`}><span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-slate-100 bg-white text-sm font-black shadow-sm" style={{ color: institution.color }} aria-hidden="true">{institution.name === "OPay" ? <Image src="/opay-logo.png" alt="" width={32} height={32} className="rounded-full object-contain" /> : <span>{institution.mark}</span>}{selectedBank === institution.name && <span className="absolute -right-1 -top-1 rounded-full bg-blue-600 p-0.5 text-white"><Check className="h-3 w-3" /></span>}</span><span className="text-[10px] font-semibold leading-tight text-slate-700 sm:text-xs">{institution.name}</span></button>)}</div></div>
              })}
              {filteredInstitutions.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No matching institutions. Try another search.</p>}
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900"><span className="font-bold">Transfer support notice:</span> availability depends on your connected transfer provider. Selecting an institution here does not launch its app or confirm it is supported for payment.</div>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
