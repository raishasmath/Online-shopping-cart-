"use client"

import { useState } from "react"
import { LogOut, Edit2, Save, X, Package, MapPin, CreditCard, Settings, MapPinIcon } from "lucide-react"
import { useAuth } from "@/utils/auth-context"

interface ProfilePageProps {
  onLogout: () => void
}

export default function ProfilePage({ onLogout }: ProfilePageProps) {
  const { user, logout, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(user?.name || "")
  const [editPicture, setEditPicture] = useState(user?.profilePicture || "")
  const [activeSection, setActiveSection] = useState<"profile" | "orders" | "addresses" | "payments" | "settings">(
    "profile",
  )

  const handleSaveProfile = () => {
    if (editName.trim()) {
      updateProfile(editName, editPicture)
      setIsEditing(false)
    }
  }

  const handleLogout = () => {
    logout()
    onLogout()
  }

  if (!user) {
    return null
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Your Account</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <nav className="flex flex-col">
              {[
                { id: "profile", label: "Profile", icon: Edit2 },
                { id: "orders", label: "Your Orders", icon: Package },
                { id: "addresses", label: "Addresses", icon: MapPin },
                { id: "payments", label: "Payment Methods", icon: CreditCard },
                { id: "settings", label: "Account Settings", icon: Settings },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id as any)}
                  className={`flex items-center gap-3 px-6 py-4 border-b border-slate-200 dark:border-slate-700 last:border-b-0 transition ${
                    activeSection === id
                      ? "bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 border-r-4 border-teal-600"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="lg:col-span-3">
          {/* Profile Section */}
          {activeSection === "profile" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
              {/* Header Banner */}
              <div className="h-32 bg-gradient-to-r from-teal-500 to-blue-600"></div>

              {/* Profile Content */}
              <div className="px-6 sm:px-8 pb-8">
                <div className="flex flex-col sm:flex-row gap-6 -mt-16 mb-8">
                  {/* Profile Picture */}
                  <div className="flex-shrink-0">
                    <img
                      src={editPicture || "/placeholder.svg"}
                      alt={user.name}
                      className="w-32 h-32 rounded-2xl border-4 border-white dark:border-slate-800 shadow-lg object-cover"
                    />
                  </div>

                  {/* Profile Info */}
                  <div className="flex-1 pt-4">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Name
                          </label>
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-700 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Profile Picture URL
                          </label>
                          <input
                            type="url"
                            value={editPicture}
                            onChange={(e) => setEditPicture(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-700 dark:text-white"
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{`Hello, ${user.name}!`}</h2>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">{user.email}</p>
                        <p className="text-slate-500 dark:text-slate-500 mt-1 text-sm">Welcome back to your account</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-8 border-t border-slate-200 dark:border-slate-700">
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleSaveProfile}
                        className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition"
                      >
                        <Save className="w-5 h-5" />
                        Save Changes
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false)
                          setEditName(user.name)
                          setEditPicture(user.profilePicture)
                        }}
                        className="flex items-center gap-2 px-6 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition"
                      >
                        <X className="w-5 h-5" />
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-6 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition"
                    >
                      <Edit2 className="w-5 h-5" />
                      Edit Profile
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Orders Section */}
          {activeSection === "orders" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Your Orders</h2>
              <div className="space-y-4">
                {[1, 2, 3].map((order) => (
                  <div
                    key={order}
                    className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
                  >
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{`Order #${100000 + order}`}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {`Delivered on ${new Date(Date.now() - order * 86400000).toLocaleDateString()}`}
                      </p>
                    </div>
                    <button className="text-teal-600 hover:text-teal-700 font-medium">View Details</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Addresses Section */}
          {activeSection === "addresses" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Saved Addresses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["Home", "Work"].map((type) => (
                  <div key={type} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPinIcon className="w-5 h-5 text-teal-600" />
                      <p className="font-semibold text-slate-900 dark:text-white">{type}</p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">123 Main Street</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">City, State 12345</p>
                    <button className="mt-3 text-teal-600 hover:text-teal-700 font-medium text-sm">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payment Methods Section */}
          {activeSection === "payments" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Payment Methods</h2>
              <div className="space-y-4">
                {[
                  { type: "Credit Card", number: "****1234" },
                  { type: "Debit Card", number: "****5678" },
                ].map((method, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <CreditCard className="w-6 h-6 text-teal-600" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{method.type}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{method.number}</p>
                      </div>
                    </div>
                    <button className="text-red-600 hover:text-red-700 text-sm">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Section */}
          {activeSection === "settings" && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Account Settings</h2>
              <div className="space-y-4">
                <button className="w-full text-left px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                  <p className="font-semibold text-slate-900 dark:text-white">Change Password</p>
                </button>
                <button className="w-full text-left px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                  <p className="font-semibold text-slate-900 dark:text-white">Email Preferences</p>
                </button>
                <button className="w-full text-left px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                  <p className="font-semibold text-slate-900 dark:text-white">Privacy Settings</p>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
