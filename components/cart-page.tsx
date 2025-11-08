"use client"

import { Trash2, ArrowLeft, Plus, Minus } from "lucide-react"
import type { CartItem } from "@/app/page"

interface CartPageProps {
  cartItems: CartItem[]
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemoveItem: (id: number) => void
  onContinueShopping: () => void
  onProceedCheckout: () => void
}

export default function CartPage({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onProceedCheckout,
}: CartPageProps) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = Math.round(subtotal * 0.05 * 100) / 100
  const total = subtotal + tax

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onContinueShopping}
          className="flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Continue Shopping
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Shopping Cart ({cartItems.length})</h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-4">Your cart is empty</p>
              <button
                onClick={onContinueShopping}
                className="inline-block bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 hover:shadow-md transition flex gap-5"
                >
                  {/* Item Image */}
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  {/* Item Details */}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">{item.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.category}</p>
                    <p className="text-2xl font-bold text-teal-600 dark:text-teal-400 mt-2">
                      ₹{item.price.toLocaleString()}
                    </p>
                  </div>

                  {/* Quantity Control */}
                  <div className="flex items-center gap-3 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="text-slate-600 hover:text-teal-600 transition"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="text-slate-600 hover:text-teal-600 transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Total */}
                  <div className="text-right">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Total</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Billing Summary */}
        {cartItems.length > 0 && (
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 sticky top-24 shadow-lg">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 border-b border-slate-200 dark:border-slate-700 pb-6">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Tax (5%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between mb-6 text-2xl font-bold text-slate-900 dark:text-white">
                <span>Total</span>
                <span className="text-teal-600 dark:text-teal-400">₹{total.toLocaleString()}</span>
              </div>

              <button
                onClick={onProceedCheckout}
                className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition transform hover:scale-105"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
