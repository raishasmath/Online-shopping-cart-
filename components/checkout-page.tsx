"use client"

import type React from "react"

import { ArrowLeft, CheckCircle } from "lucide-react"
import { useState } from "react"
import type { CartItem } from "@/app/page"
import { useToast, ToastContainer } from "@/utils/toast"

interface CheckoutPageProps {
  cartItems: CartItem[]
  onBack: () => void
  onComplete: () => void
}

export default function CheckoutPage({ cartItems, onBack, onComplete }: CheckoutPageProps) {
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const { toasts, addToast } = useToast()
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "cod">("card")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: "",
  })

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = Math.round(subtotal * 0.05 * 100) / 100
  const total = subtotal + tax

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateUPI = (upiId: string) => {
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/
    return upiRegex.test(upiId)
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault()

    if (paymentMethod === "card") {
      if (!formData.cardNumber || !formData.expiry || !formData.cvv) {
        addToast("Please fill in all card details", "error")
        return
      }
    } else if (paymentMethod === "upi") {
      if (!formData.upiId || !validateUPI(formData.upiId)) {
        addToast("Please enter a valid UPI ID (e.g., username@bank)", "error")
        return
      }
    }

    setPaymentSuccess(true)
    addToast("Payment successful! Order confirmed.", "success")
    setTimeout(() => {
      onComplete()
    }, 3000)
  }

  if (paymentSuccess) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-green-50 dark:bg-green-950 border-2 border-green-500 rounded-2xl p-12">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-green-600 mb-2">Payment Successful!</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
            Thank you for your purchase. Your order will be delivered soon.
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Total: ₹{total.toLocaleString()}</p>
          <div className="text-slate-600 dark:text-slate-400 text-sm">Redirecting to home in a few seconds...</div>
        </div>
        <ToastContainer toasts={toasts} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <ToastContainer toasts={toasts} />

      {/* Back Button */}
      <button onClick={onBack} className="flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium mb-8">
        <ArrowLeft className="w-5 h-5" />
        Back to Cart
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Payment Form */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Complete Your Purchase</h1>

          <form onSubmit={handlePayment} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                required
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                required
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {/* Payment Method Selection */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Payment Method</h2>
              <div className="space-y-3">
                {[
                  { id: "card", label: "Credit/Debit Card" },
                  { id: "upi", label: "UPI (Unified Payments Interface)" },
                  { id: "cod", label: "Cash on Delivery" },
                ].map((method) => (
                  <label key={method.id} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value as any)}
                      className="w-4 h-4"
                    />
                    <span className="text-slate-700 dark:text-slate-300">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {paymentMethod === "card" && (
              <>
                {/* Card Details Header */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Card Information</h2>
                </div>

                {/* Card Number */}
                <div>
                  <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white font-mono"
                  />
                </div>

                {/* Expiry and CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">Expiry Date</label>
                    <input
                      type="text"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      maxLength={3}
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>
              </>
            )}

            {paymentMethod === "upi" && (
              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">UPI Details</h2>
                <div>
                  <label className="block text-sm font-bold text-slate-900 dark:text-white mb-2">UPI ID</label>
                  <input
                    type="text"
                    name="upiId"
                    value={formData.upiId}
                    onChange={handleInputChange}
                    placeholder="username@bank"
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    Example: yourname@okhdfcbank, yourname@okaxis, yourname@okicici
                  </p>
                </div>
              </div>
            )}

            {paymentMethod === "cod" && (
              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Pay when your order is delivered. No payment required now.
                  </p>
                </div>
              </div>
            )}

            {/* Pay Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
            >
              {paymentMethod === "cod" ? "Place Order" : "Pay Now ₹" + total.toLocaleString()}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 sticky top-24">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Order Summary</h2>

            {/* Cart Items */}
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-slate-200 dark:border-slate-700 pt-6 space-y-3">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (5%)</span>
                <span>₹{tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold text-slate-900 dark:text-white">
                <span>Total</span>
                <span className="text-teal-600 dark:text-teal-400">₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
