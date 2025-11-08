"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Check } from "lucide-react"
import { useState } from "react"

interface CartItem {
  id: number
  name: string
  price: number
  category: string
  quantity: number
}

interface BillingSummaryProps {
  cartItems: CartItem[]
  onBack: () => void
  onCheckoutComplete: () => void
}

export default function BillingSummary({ cartItems, onBack, onCheckoutComplete }: BillingSummaryProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const getDiscount = () => {
    let discount = 0
    cartItems.forEach((item) => {
      if (item.category === "Electronics" && item.price * item.quantity > 5000) {
        discount += item.price * item.quantity * 0.1
      } else if (item.category === "Clothing" && item.price * item.quantity > 3000) {
        discount += item.price * item.quantity * 0.05
      }
    })
    return discount
  }

  const discount = getDiscount()
  const taxableAmount = subtotal - discount
  const tax = taxableAmount * 0.05
  const total = taxableAmount + tax

  const handleCheckout = async () => {
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsProcessing(false)
    setIsComplete(true)
  }

  if (isComplete) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md dark:bg-slate-900 dark:border-slate-800 text-center">
          <CardContent className="pt-8 pb-8">
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-green-100 dark:bg-green-900 p-4">
                <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">Order Confirmed!</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Thank you for your purchase. Your order has been placed successfully.
            </p>
            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg mb-6">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Order Total</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">₹{total.toLocaleString("en-IN")}</p>
            </div>
            <Button
              onClick={onCheckoutComplete}
              className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
            >
              Continue Shopping
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shopping
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2">
            <Card className="dark:bg-slate-900 dark:border-slate-800 mb-6">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-slate-50">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                  >
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-slate-50">{item.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {item.category} • Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-lg text-slate-900 dark:text-slate-50">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Billing Breakdown */}
            <Card className="dark:bg-slate-900 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-slate-50">Billing Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-slate-700 dark:text-slate-300">
                    <span>Subtotal</span>
                    <span className="font-medium">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>Discount Applied</span>
                      <span className="font-medium">-₹{discount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-700 dark:text-slate-300">
                    <span>Taxable Amount</span>
                    <span className="font-medium">₹{taxableAmount.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700 pt-3">
                    <span>Tax (5%)</span>
                    <span className="font-medium">₹{tax.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Final Total and Checkout */}
          <div>
            <Card className="sticky top-8 dark:bg-slate-900 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-slate-50">Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 p-6 rounded-lg">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Total Amount</p>
                  <p className="text-4xl font-bold text-blue-600 dark:text-blue-400 text-balance">
                    ₹{total.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <input type="checkbox" id="terms" className="w-4 h-4" defaultChecked />
                    <label htmlFor="terms" className="text-sm text-slate-700 dark:text-slate-300">
                      I agree to the terms
                    </label>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    disabled={isProcessing}
                    className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
                  >
                    {isProcessing ? "Processing..." : "Complete Purchase"}
                  </Button>

                  <Button
                    onClick={onBack}
                    variant="outline"
                    className="w-full dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 bg-transparent"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
