"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Minus, Plus, X, ShoppingBag } from "lucide-react"

interface CartItem {
  id: number
  name: string
  price: number
  category: string
  quantity: number
}

interface CartSidebarProps {
  cartItems: CartItem[]
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemoveItem: (id: number) => void
  onCheckout: () => void
}

export default function CartSidebar({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout }: CartSidebarProps) {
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

  return (
    <Card className="sticky top-24 dark:bg-slate-900 dark:border-slate-800 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
          <ShoppingBag className="w-5 h-5" />
          Your Cart
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {cartItems.length === 0 ? (
          <p className="text-center text-slate-500 dark:text-slate-400 py-8">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-slate-900 dark:text-slate-50 truncate">{item.name}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-600 dark:hover:text-red-400 rounded"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
                <span className="font-medium text-slate-900 dark:text-slate-50">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                  <span>Discount (10%)</span>
                  <span className="font-medium">-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Tax (5%)</span>
                <span className="font-medium text-slate-900 dark:text-slate-50">₹{tax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-slate-200 dark:border-slate-700 pt-2 text-slate-900 dark:text-slate-50">
                <span>Total</span>
                <span className="text-blue-600 dark:text-blue-400">₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <Button
              onClick={onCheckout}
              className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
              disabled={cartItems.length === 0}
            >
              Checkout
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}
