"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, User, Mail, Edit3, Save, LogOut, ShieldCheck } from "lucide-react"
import { useState } from "react"

interface ProfileScreenProps {
  userName: string
  userEmail: string
  onBack: () => void
  onLogout: () => void
  onSaveProfile: (name: string) => void
}

export default function ProfileScreen({ userName, userEmail, onBack, onLogout, onSaveProfile }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedName, setEditedName] = useState(userName)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [feedbackError, setFeedbackError] = useState("")

  const handleSave = () => {
    const cleanName = editedName.trim()
    if (cleanName.length < 2) {
      setFeedbackError("Enter a name with at least 2 characters.")
      return
    }
    try {
      onSaveProfile(cleanName)
      setEditedName(cleanName)
      setIsEditing(false)
      setFeedbackError("")
      setFeedback("Profile updated successfully.")
    } catch {
      setFeedbackError("We could not save your profile. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f7ff]">
      <div className="bg-gradient-to-r from-[#071956] via-[#123fc1] to-[#5422ce] px-4 py-6">
        <div className="flex items-center space-x-4 mb-4">
          <Button onClick={onBack} variant="ghost" size="icon" className="text-white hover:bg-purple-500">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-white text-xl font-semibold">Profile</h1>
        </div>
      </div>

      <div className="px-4 py-8">
        <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-[0_18px_50px_rgba(33,60,130,0.12)] max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-[#123fc1] to-[#5422ce] rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-slate-900">{editedName}</h2>
            <p className="text-gray-600">PAYGO User</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="flex items-center space-x-2 text-gray-600 text-sm font-medium mb-2">
                <User className="h-4 w-4" />
                <span>Full Name</span>
              </label>
              {isEditing ? (
                <Input value={editedName} onChange={(e) => setEditedName(e.target.value)} className="w-full" />
              ) : (
                <div className="p-3 bg-gray-50 rounded-lg border">
                  <span className="text-slate-900">{editedName}</span>
                </div>
              )}
            </div>

            <div>
              <label className="flex items-center space-x-2 text-gray-600 text-sm font-medium mb-2">
                <Mail className="h-4 w-4" />
                <span>Email Address</span>
              </label>
              <div className="p-3 bg-gray-50 rounded-lg border">
                <span className="text-slate-900">{userEmail}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-900"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /><p>Email and account credentials are protected here. Update them only through verified account-security steps.</p></div>
          </div>

          <div className="mt-8 space-y-3">
            {isEditing ? (
              <div className="flex space-x-3">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white flex items-center justify-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </Button>
                <Button onClick={() => setIsEditing(false)} variant="outline" className="flex-1">
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => setIsEditing(true)}
                className="w-full bg-gradient-to-r from-[#123fc1] to-[#5422ce] hover:from-purple-700 hover:to-orange-600 text-white flex items-center justify-center space-x-2"
              >
                <Edit3 className="h-4 w-4" />
                <span>Edit Profile</span>
              </Button>
            )}

            {feedback && <p role="status" className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">{feedback}</p>}
            {feedbackError && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{feedbackError}</p>}
            <Button onClick={() => setShowLogoutConfirm(true)} variant="outline" className="w-full border-red-200 text-red-700 hover:bg-red-50"><LogOut className="mr-2 h-4 w-4" />Log out</Button>
          </div>
        </div>
      </div>
      {showLogoutConfirm && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4" role="presentation"><section role="dialog" aria-modal="true" aria-labelledby="logout-title" className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600"><LogOut className="h-5 w-5" /></div><h2 id="logout-title" className="text-lg font-black text-slate-900">Log out of PAYgO?</h2><p className="mt-1 text-sm text-slate-600">You&apos;ll need to sign in again to access your account.</p><div className="mt-5 flex gap-3"><Button variant="outline" className="flex-1" onClick={() => setShowLogoutConfirm(false)}>Cancel</Button><Button className="flex-1 bg-red-600 text-white hover:bg-red-700" onClick={onLogout}>Log out</Button></div></section></div>}
    </div>
  )
}
